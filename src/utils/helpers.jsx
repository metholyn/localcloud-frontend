import React from 'react';
import { FileText, Image as ImageIcon, Film, Music, Archive } from 'lucide-react';

// 1. Форматування розміру (Оригінальна)
/**
 * @file helpers.jsx
 * @brief Допоміжні утиліти для форматування розміру файлів, дати, ініціалів та вибору іконок.
 */

/**
 * @brief Форматує розмір у байтах у людиночитаний рядок (B, KB, MB, GB).
 * @param {number} bytes - Розмір у байтах.
 * @returns {string} Відформатований рядок розміру.
 */
export const formatBytes = (bytes) => {
  if (bytes === 0) return '0 B'; 
  const k = 1024; 
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// 2. Форматування дати (Оригінальна)
/**
 * @brief Форматує ISO-рядок дати у локальний формат дати та часу.
 * @param {string} dateString - Рядок дати.
 * @returns {string} Локалізована дата та час.
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return 'Невідомо';
  return new Date(dateString).toLocaleString('uk-UA', { 
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' 
  });
};

// 3. Отримання розширення файлу (Оригінальна)
/**
 * @brief Повертає розширення файлу у верхньому регістрі.
 * @param {string} filename - Ім'я файлу.
 * @returns {string} Розширення файлу або порожній рядок.
 */
export const getFileExtension = (filename) => {
  if (!filename) return 'FILE';
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop().toUpperCase() : 'FILE';
};

// 4. Літера для аватарки (Оригінальна - приймає name та email)
/**
 * @brief Повертає першу літеру імені або email для текстового аватара.
 * @param {string} name - Ім'я користувача.
 * @param {string} email - Email користувача.
 * @returns {string} Велика літера для аватара.
 */
export const getAvatarLetter = (name, email) => {
  return name ? name.charAt(0).toUpperCase() : (email ? email.charAt(0).toUpperCase() : 'U');
};

// 5. Оновлені іконки (Ваша основа + додано Music та Archive)
/**
 * @brief Повертає React-компонент іконки відповідно до MIME-типу або розширення файлу.
 * @param {string} [mimeType=''] - MIME-тип файлу.
 * @param {string} [fileName=''] - Ім'я файлу.
 * @returns {JSX.Element} Іконка файлу.
 */
export const getFileIcon = (mimeType = '', fileName = '') => {
  // Дістаємо розширення
  const ext = fileName ? fileName.toLowerCase().split('.').pop() : '';
  
  // СУВОРА ПЕРЕВІРКА: Дивимось тільки на розширення!
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext)) 
    return <ImageIcon className="text-emerald-500 shrink-0" size={20} />;
    
  if (['mp4', 'webm', 'ogg', 'mov', 'mkv', 'avi'].includes(ext)) 
    return <Film className="text-indigo-500 shrink-0" size={20} />;
    
  if (['mp3', 'wav', 'ogg', 'm4a', 'flac'].includes(ext)) 
    return <Music className="text-sky-500 shrink-0" size={20} />;
    
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) 
    return <Archive className="text-amber-500 shrink-0" size={20} />;
    
  if (['pdf', 'doc', 'docx', 'txt', 'csv', 'js', 'py'].includes(ext)) 
    return <FileText className="text-rose-500 shrink-0" size={20} />;
    
  // Якщо розширення взагалі невідоме або стерте:
  return <FileText className="text-slate-400 shrink-0" size={20} />;
};