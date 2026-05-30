const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const planRoutes = require('./plan.routes');
const subscriptionRoutes = require('./subscription.routes');

// const paymentRoutes = require('./payment.routes');
const designRoutes = require('./design.routes');
// const orderRoutes = require('./order.routes');
const businessRoutes = require('./business.routes');
const userBusinessRoutes = require('./userBusiness.routes');
const profileRoutes = require('./profile.routes');
const userDesignRoutes = require('./userDesign.routes');
const inquiryRoutes = require('./inquiry.routes');
const { sendMail } = require('../utils/mailer.util');
const bcrypt = require('bcrypt');

const router = express.Router();

/**
 * @swagger
 * /ping:
 *   get:
 *     tags: [Health]
 *     summary: Health check
 *     responses:
 *       200:
 *         description: API is running
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: API is running
 */
router.get('/ping', (req, res) => {
    res.json({ message: 'API is running' });
});

if (process.env.NODE_ENV !== 'production') {
    /**
     * @swagger
     * /bcrypt:
     *   post:
     *     tags: [Dev]
     *     summary: Hash a string with bcrypt (dev/staging only)
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required: [value]
     *             properties:
     *               value:
     *                 type: string
     *               rounds:
     *                 type: integer
     *                 default: 10
     *     responses:
     *       200:
     *         description: Bcrypt hash of the given value
     */
    router.post('/bcrypt', async (req, res) => {
        try {
            const { value, rounds = 10 } = req.body;
            if (!value) return res.status(400).json({ error: 'value is required' });
            const hash = await bcrypt.hash(String(value), Number(rounds));
            res.json({ hash });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });
}

// create a email test endpoint to verify email configuration
if (process.env.NODE_ENV !== 'production') {
    router.get('/email-test', async (req, res) => {
        try {
            await sendMail({
                to: 'pramod.ravindran.nair@gmail.com',
                subject: 'Test Email',
                html: '<h1>This is a test email</h1>',
            });
            res.json({ message: 'Test email sent successfully' });
        } catch (error) {
            console.error('Error sending test email:', error);
            res.status(500).json({ message: 'Error sending test email', error });
        }
    });
}

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/plans', planRoutes);
router.use('/subscriptions', subscriptionRoutes);
// router.use('/payments', paymentRoutes);
router.use('/designs', designRoutes);

// router.use('/orders', orderRoutes);
router.use('/businesses', businessRoutes);
router.use('/user-businesses', userBusinessRoutes);
router.use('/profile', profileRoutes);
router.use('/user-designs', userDesignRoutes);
router.use('/inquiries', inquiryRoutes);

module.exports = router;
