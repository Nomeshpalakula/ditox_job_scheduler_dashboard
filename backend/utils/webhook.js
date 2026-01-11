const axios = require('axios');

const sendWebhook = async (job) => {
  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn('WEBHOOK_URL not set in .env');
    return;
  }

  const payload = {
    jobId: job.id,
    taskName: job.taskName,
    priority: job.priority,
    payload: job.payload,
    status:job.status,
    updatedat:job.updatedat,
    completedAt: job.completedAt ? job.completedAt.toISOString() : null,
  };

  try {
    const response = await axios.post(webhookUrl, payload, {
      timeout: 8000,
      headers: { 'Content-Type': 'application/json' }
    });
    console.log(`Webhook sent successfully for job #${job.id} → Status: ${response.status}`);
  } catch (error) {
    console.error(`Webhook failed for job #${job.id}:`, error.message);
  }
};

module.exports = { sendWebhook };