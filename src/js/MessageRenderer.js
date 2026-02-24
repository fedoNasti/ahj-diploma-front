//отрисовка сообщений

export default class MessageRenderer {
  constructor(){

  }

  // Функция для преобразования ссылок в тексте
  linkify(text) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlRegex, (url) => 
      `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`
    );
  }

  // Создание DOM-элемента сообщения
  createMessageElement(message) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', 'message-out');
    
    const textWithLinks = this.linkify(message.text);
    messageDiv.innerHTML = textWithLinks;
    
    const timeSpan = document.createElement('div');
    timeSpan.classList.add('message-time');
    timeSpan.textContent = new Date(message.timestamp).toLocaleTimeString([], 
      { hour: '2-digit', minute: '2-digit' });
    messageDiv.appendChild(timeSpan);
    
    return messageDiv;
  }

  // Добавление сообщения в контейнер и прокрутка вниз
  addMessageToDOM(container, message) {
    const element = this.createMessageElement(message);
    container.appendChild(element);
    container.scrollTop = container.scrollHeight;
  }

  clearContainer(container) {
    container.innerHTML = '';
  }
}

