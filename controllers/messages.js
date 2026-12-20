const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'data', 'messages.json');

function saveMessage(req, res) {
  const { name, email, message } = req.body || {};
  const fields = [name, email, message];

  if (fields.some(value => typeof value !== 'string' || !value.trim())) {
    return res.status(400).send('Please fill in your name, email and message.');
  }

  try {
    const messages = JSON.parse(fs.readFileSync(file, 'utf8'));
    messages.push({ name: name.trim(), email: email.trim(), message: message.trim() });
    fs.writeFileSync(file + '.tmp', JSON.stringify(messages, null, 2) + '\n');
    fs.renameSync(file + '.tmp', file);
    res.send('Thank you for your message.');
  } catch {
    res.status(500).send('Unable to save your message.');
  }
}

module.exports = saveMessage;
