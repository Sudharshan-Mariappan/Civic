const cron = require('node-cron');
const supabase = require('../config/supabase');

const checkSLAs = async () => {
    console.log('[CRON] Starting SLA check...');
    try {
        const { data: complaints, error } = await supabase
            .from('complaints')
            .select('*, sla_config(deadline_hours)')
            .in('status', ['open', 'assigned', 'in_progress']);

        if (error) throw error;

        for (const complaint of complaints) {
            const createdAt = new Date(complaint.created_at);
            const msPerHour = 60 * 60 * 1000;
            const deadlineHours = complaint.sla_config.deadline_hours;
            const deadlineDate = new Date(createdAt.getTime() + (deadlineHours * msPerHour));
            
            const now = new Date();

            if (now > deadlineDate) {
                console.log(`[CRON] Escalating Ticket ${complaint.ticket_id} (Past SLA)`);
                
                await supabase
                    .from('complaints')
                    .update({ status: 'escalated', updated_at: now.toISOString() })
                    .eq('id', complaint.id);
            }
        }
        console.log('[CRON] SLA check completed.');
    } catch (err) {
        console.error('[CRON] Error checking SLAs:', err.message);
    }
};

const startCronJobs = () => {
    // Run every 30 minutes
    cron.schedule('*/30 * * * *', checkSLAs);
    console.log('[CRON] Jobs scheduled.');
};

module.exports = { startCronJobs, checkSLAs };
