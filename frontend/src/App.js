// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Начинаем запрос к API...');
        
        // Пробуем разные варианты URL
        const response = await fetch('http://localhost:5000/api/services');
        
        if (!response.ok) {
          throw new Error(`HTTP ошибка: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Данные получены:', data);
        setServices(data);
        setLoading(false);
      } catch (err) {
        console.error('Полная ошибка:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>be MATYR - Семейные парикмахерские в Уфе</h1>
        
        {error && (
          <div style={{ color: 'red', margin: '20px' }}>
            <h3>Ошибка: {error}</h3>
            <p>Проверьте:</p>
            <ul>
              <li>Сервер Express запущен на порту 5000?</li>
              <li>Есть ли CORS ошибки в консоли браузера?</li>
              <li>Прокси настроен в package.json фронтенда?</li>
            </ul>
          </div>
        )}
        
        {loading ? (
          <p>Загрузка услуг...</p>
        ) : (
          <div>
            <h2>Наши услуги:</h2>
            <ul>
              {services.map(service => (
                <li key={service.id}>
                  {service.name} - {service.price} руб.
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <button 
          onClick={() => {
            // Тестовый запрос
            fetch('http://localhost:5000/api/test')
              .then(r => r.json())
              .then(data => console.log('Тестовый ответ:', data))
              .catch(e => console.error('Тестовая ошибка:', e));
          }}
          style={{ marginTop: '20px', padding: '10px' }}
        >
          Тест API
        </button>
      </header>
    </div>
  );
}

export default App;