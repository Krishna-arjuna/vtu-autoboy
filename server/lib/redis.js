const axios = require("axios");

const URL = process.env.KV_REST_API_URL;
const TOKEN = process.env.KV_REST_API_TOKEN;

async function kv(cmd) {
    if (!URL || !TOKEN) return null;

    return axios.post(URL, cmd, {
        headers: { Authorization: `Bearer ${TOKEN}` }
    });
}

async function getStats() {
    return {
        studentsHelped: 1000,
        lecturesCompleted: 50000
    };
}

async function recordJobCreated() {}
async function recordLecturesCompleted() {}

async function saveJob() {}
async function updateJobFields() {}
async function loadJob() {}
async function deleteJob() {}

async function enqueueJobId() {}
async function removeJobFromQueue() {}
async function loadQueuedJobIds() { return [] }
async function clearQueue() {}

async function setDedupKey() {}
async function getDedupKey() {}
async function deleteDedupKey() {}

async function ensureSeed() {}

module.exports = {
    getStats,
    recordJobCreated,
    recordLecturesCompleted,
    saveJob,
    updateJobFields,
    loadJob,
    deleteJob,
    enqueueJobId,
    removeJobFromQueue,
    loadQueuedJobIds,
    clearQueue,
    setDedupKey,
    getDedupKey,
    deleteDedupKey,
    ensureSeed
};