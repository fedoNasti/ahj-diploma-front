//работа с сервером

import { API_BASE_URL } from './constants';

export default class ChatAPI {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

   async loadMessages() {
    const response = await fetch(`${this.baseUrl}/messages`);
    if (!response.ok) throw new Error('Failed to load messages');
    return response.json();
  }

  async sendMessage(text) {
    const response = await fetch(`${this.baseUrl}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) throw new Error('Failed to send message');
    return response.json();
  }
}

