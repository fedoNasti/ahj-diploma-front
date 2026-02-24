import ChatAPI from './ChatAPI';
import MessageRenderer from './messageRenderer';

export default class App {
  constructor() {
    this.api = new ChatAPI();
    this.renderer = new MessageRenderer();
  }

  init() {
    // Поиск DOM-элементов
    this.messagesContainer = document.getElementById('messages');
    this.messageForm = document.getElementById('messageForm');
    this.messageInput = document.getElementById('messageInput');

    // Привязываем обработчики
    this.initEventListeners();
    this.loadInitialMessages();
  }

  // Загрузка истории сообщений
  async loadInitialMessages() {
    try {
      const messages = await this.api.loadMessages();
      messages.forEach(msg => this.renderer.addMessageToDOM(this.messagesContainer, msg));
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  }

  // Отправка нового сообщения
  async handleSubmit(event) {
    event.preventDefault();
    const text = this.messageInput.value.trim();
    if (!text) return;

    try {
      const newMessage = await this.api.sendMessage(text);
      this.renderer.addMessageToDOM(this.messagesContainer, newMessage);
      this.messageInput.value = '';
    } catch (error) {
      console.error('Error sending message:', error);
    }
  }

  // Подписка на события
  initEventListeners() {
    this.messageForm.addEventListener('submit', this.handleSubmit.bind(this));
  }
}



