const express = require('express');
const router = express.Router();
const twilio = require('twilio');
const supabase = require('../config/supabase');

const handleIncomingMessage = async (req, res, source) => {
    const twiml = new twilio.twiml.MessagingResponse();
    const from = req.body.From || '';
    const body = req.body.Body ? req.body.Body.trim().toLowerCase() : '';
    const phone = from.replace('whatsapp:', '');

    if (!phone) {
        return res.status(400).send('No phone provided');
    }

    let { data: citizen } = await supabase.from('citizens').select('*').eq('phone', phone).single();
    
    if (!citizen) {
        const { data: newCitizen } = await supabase.from('citizens').insert([{ phone }]).select().single();
        citizen = newCitizen;
        twiml.message('Welcome to Smart Civic Reporting! Reply with the category of your complaint: garbage, pothole, drainage, water_leak, or streetlight.');
        return res.type('text/xml').send(twiml.toString());
    }

    const categories = ['garbage', 'pothole', 'drainage', 'water_leak', 'streetlight'];
    let category = categories.find(c => body.includes(c.replace('_', ' ')));

    if (category) {
        const ticketId = `CMP-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
        const { error } = await supabase.from('complaints').insert([{
            ticket_id: ticketId,
            category: category,
            citizen_id: citizen.id,
            description: `Reported via ${source}`,
            status: 'open'
        }]);

        if (error) {
            twiml.message('Sorry, there was an error processing your complaint.');
        } else {
            twiml.message(`Thank you! Your complaint is registered. Ticket ID: ${ticketId}`);
        }
    } else {
        twiml.message('Please specify category: garbage, pothole, drainage, water leak, or streetlight.');
    }

    res.type('text/xml').send(twiml.toString());
};

router.post('/whatsapp', async (req, res) => {
    await handleIncomingMessage(req, res, 'whatsapp');
});

router.post('/sms', async (req, res) => {
    await handleIncomingMessage(req, res, 'sms');
});

router.post('/ivr', async (req, res) => {
    const twiml = new twilio.twiml.VoiceResponse();
    const gather = twiml.gather({ numDigits: 1, action: '/webhook/ivr/process' });
    gather.say('Welcome. Press 1 for garbage, 2 for pothole, 3 for drainage, 4 for water leak, 5 for streetlight fault.');
    twiml.redirect('/webhook/ivr');
    res.type('text/xml').send(twiml.toString());
});

router.post('/ivr/process', async (req, res) => {
    const twiml = new twilio.twiml.VoiceResponse();
    const digits = req.body.Digits;
    const phone = req.body.From;

    const map = { '1': 'garbage', '2': 'pothole', '3': 'drainage', '4': 'water_leak', '5': 'streetlight' };
    const category = map[digits];

    if (category && phone) {
        let { data: citizen } = await supabase.from('citizens').select('*').eq('phone', phone).single();
        if (!citizen) {
            const { data: newCitizen } = await supabase.from('citizens').insert([{ phone }]).select().single();
            citizen = newCitizen;
        }

        const ticketId = `CMP-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
        await supabase.from('complaints').insert([{
            ticket_id: ticketId,
            category,
            citizen_id: citizen.id,
            description: 'Reported via IVR',
            status: 'open'
        }]);

        twiml.say(`Thank you. Your complaint for ${category.replace('_', ' ')} has been registered.`);
    } else {
        twiml.say('Sorry, I did not understand that choice.');
    }

    res.type('text/xml').send(twiml.toString());
});

module.exports = router;
