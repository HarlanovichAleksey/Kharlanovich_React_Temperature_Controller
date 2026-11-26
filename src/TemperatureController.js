import React, { useState } from 'react';

// Константы лимитов
const MIN_TEMP = -5;
const MAX_TEMP = 45;

// Функция для плавного определения цвета (интерполяция)
const getTemperatureColor = (temp) => {
  // Ограничиваем температуру для градиента, чтобы не уходить в крайности
  const t = Math.max(0, Math.min(1, (temp - (-10)) / (50 - (-10))));
  
  // Цвета для градиента: синий -> голубой -> зеленый -> оранжевый -> красный
  const cold = { r: 74, g: 144, b: 226 };    // #4A90E2
  const cool = { r: 135, g: 206, b: 235 };   // #87CEEB
  const comfortable = { r: 76, g: 175, b: 80 }; // #4CAF50
  const warm = { r: 255, g: 152, b: 0 };     // #FF9800
  const hot = { r: 244, g: 67, b: 54 };      // #F44336

  let r, g, b;
  
  if (t <= 0.25) {
    // От -10 до 5 градусов (Синий -> Голубой)
    const localT = t / 0.25;
    r = cold.r + (cool.r - cold.r) * localT;
    g = cold.g + (cool.g - cold.g) * localT;
    b = cold.b + (cool.b - cold.b) * localT;
  } else if (t <= 0.5) {
    // От 5 до 20 градусов (Голубой -> Зеленый)
    const localT = (t - 0.25) / 0.25;
    r = cool.r + (comfortable.r - cool.r) * localT;
    g = cool.g + (comfortable.g - cool.g) * localT;
    b = cool.b + (comfortable.b - cool.b) * localT;
  } else if (t <= 0.75) {
    // От 20 до 35 градусов (Зеленый -> Оранжевый)
    const localT = (t - 0.5) / 0.25;
    r = comfortable.r + (warm.r - comfortable.r) * localT;
    g = comfortable.g + (warm.g - comfortable.g) * localT;
    b = comfortable.b + (warm.b - comfortable.b) * localT;
  } else {
    // От 35 до 50 градусов (Оранжевый -> Красный)
    const localT = (t - 0.75) / 0.25;
    r = warm.r + (hot.r - warm.r) * localT;
    g = warm.g + (hot.g - warm.g) * localT;
    b = warm.b + (hot.b - warm.b) * localT;
  }

  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
};

export default function TemperatureController() {
  const [temp, setTemp] = useState(20);
  const [isProtectionEnabled, setIsProtectionEnabled] = useState(true);

  const isOverheat = temp >= MAX_TEMP && isProtectionEnabled;
  const isFreeze = temp <= MIN_TEMP && isProtectionEnabled;

  const handleIncrease = () => {
    if (isOverheat) return;
    setTemp((prev) => prev + 1);
  };

  const handleDecrease = () => {
    if (isFreeze) return;
    setTemp((prev) => prev - 1);
  };

  // Стили
  const styles = {
    container: {
      backgroundColor: '#6c6c6c', // Сделали чуть темнее для контраста
      borderRadius: '30px',       // Увеличили скругление
      width: '320px',
      minHeight: '550px',         // РАСТЯНУЛИ ПО ВЫСОТЕ
      padding: '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between', // Распределили элементы равномерно
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      boxShadow: '0 15px 30px rgba(0,0,0,0.3), inset 0 2px 5px rgba(255,255,255,0.1)',
      margin: '50px auto',
      transition: 'all 0.3s ease',
    },
    circle: {
      width: '180px',
      height: '180px',
      borderRadius: '50%',
      backgroundColor: getTemperatureColor(temp),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: '42px',          // Увеличили шрифт
      fontWeight: '700',
      color: '#fff',             // Белый текст лучше читается на цветном фоне
      textShadow: '0 2px 4px rgba(0,0,0,0.3)',
      // Улучшенная тень для объема
      boxShadow: '0 10px 20px rgba(0,0,0,0.2), inset 0 -5px 15px rgba(0,0,0,0.1), inset 0 5px 15px rgba(255,255,255,0.3)',
      transition: 'background-color 0.4s ease, transform 0.1s ease', // ПЛАВНЫЙ ПЕРЕХОД ЦВЕТА
      userSelect: 'none',
    },
    checkboxContainer: {
      display: 'flex',
      alignItems: 'center',
      color: '#f0f0f0',
      fontSize: '15px',
      backgroundColor: 'rgba(0,0,0,0.2)', // Плашка под чекбокс
      padding: '10px 20px',
      borderRadius: '20px',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      userSelect: 'none',
    },
    checkbox: {
      marginRight: '10px',
      width: '18px',
      height: '18px',
      cursor: 'pointer',
      accentColor: '#4CAF50', // Зеленая галочка
    },
    buttonsContainer: {
      display: 'flex',
      gap: '30px',
    },
    button: (isDisabled) => ({
      width: '70px',
      height: '70px',
      borderRadius: '50%',
      border: 'none',
      backgroundColor: '#f5eedc', // Приятный бежевый
      fontSize: '30px',
      fontWeight: 'bold',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      opacity: isDisabled ? 0.4 : 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      boxShadow: isDisabled ? 'none' : '0 6px 0 #c9bea5, 0 8px 15px rgba(0,0,0,0.2)', // 3D-эффект кнопки
      transform: isDisabled ? 'translateY(4px)' : 'translateY(0)', // Кнопка "вжата", если выключена
      transition: 'all 0.1s ease',
      color: '#444',
      userSelect: 'none',
    }),
    notification: (isOverheat) => ({
      backgroundColor: isOverheat ? '#ffebee' : '#e3f2fd', // Светло-красный / Светло-синий
      color: isOverheat ? '#c62828' : '#1565c0',          // Темно-красный / Темно-синий текст
      padding: '15px 20px',
      borderRadius: '15px',
      fontSize: '15px',
      textAlign: 'center',
      width: '90%',
      boxSizing: 'border-box',
      fontWeight: 'bold',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      // Анимация появления
      animation: 'fadeIn 0.3s ease-out',
    }),
  };

  return (
    <>
      {/* Добавляем глобальный стиль для анимации */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={styles.container}>
        {/* Индикатор */}
        <div style={styles.circle}>{temp}°C</div>

        {/* Чекбокс */}
        <label style={styles.checkboxContainer}>
          <input
            type="checkbox"
            checked={isProtectionEnabled}
            onChange={(e) => setIsProtectionEnabled(e.target.checked)}
            style={styles.checkbox}
          />
          Защита от температуры
        </label>

        {/* Кнопки */}
        <div style={styles.buttonsContainer}>
          <button
            style={styles.button(isFreeze)}
            onClick={handleDecrease}
            disabled={isFreeze}
            onMouseDown={(e) => !isFreeze && (e.currentTarget.style.transform = 'translateY(4px)')}
            onMouseUp={(e) => !isFreeze && (e.currentTarget.style.transform = 'translateY(0)')}
            onMouseLeave={(e) => !isFreeze && (e.currentTarget.style.transform = 'translateY(0)')}
          >
            -
          </button>
          <button
            style={styles.button(isOverheat)}
            onClick={handleIncrease}
            disabled={isOverheat}
            onMouseDown={(e) => !isOverheat && (e.currentTarget.style.transform = 'translateY(4px)')}
            onMouseUp={(e) => !isOverheat && (e.currentTarget.style.transform = 'translateY(0)')}
            onMouseLeave={(e) => !isOverheat && (e.currentTarget.style.transform = 'translateY(0)')}
          >
            +
          </button>
        </div>

        {/* Уведомления */}
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', minHeight: '60px' }}>
          {isOverheat && <div style={styles.notification(true)}>Сработала защита от перегрева</div>}
          {isFreeze && <div style={styles.notification(false)}>Сработала защита от переохлаждения</div>}
        </div>
      </div>
    </>
  );
}