'use client';

import { useState, useRef, useCallback } from 'react';
import { AddListingData } from '../../shared/types';

interface Step4Props {
  data: Partial<AddListingData>;
  onUpdate: (data: Partial<AddListingData>) => void;
  onSubmit: () => void;
  onPrev: () => void;
  isSubmitting?: boolean;
}

const WEEKDAYS = [
  { id: 'monday', label: 'Понеділок', short: 'Пн' },
  { id: 'tuesday', label: 'Вівторок', short: 'Вт' },
  { id: 'wednesday', label: 'Середа', short: 'Ср' },
  { id: 'thursday', label: 'Четвер', short: 'Чт' },
  { id: 'friday', label: "П'ятниця", short: 'Пт' },
  { id: 'saturday', label: 'Субота', short: 'Сб' },
  { id: 'sunday', label: 'Неділя', short: 'Нд' },
];

const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];

export default function Step4PhotosSchedule({ data, onUpdate, onSubmit, onPrev, isSubmitting }: Step4Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dragActive, setDragActive] = useState(false);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof AddListingData, value: any) => {
    onUpdate({ [field]: value });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  // Обробка файлів
  const handleFiles = useCallback(
    (files: FileList) => {
      const validFiles: File[] = [];
      const newPreviews: string[] = [];

      Array.from(files).forEach((file) => {
        if (file.type.startsWith('image/')) {
          validFiles.push(file);
          const reader = new FileReader();
          reader.onload = (e) => {
            newPreviews.push(e.target?.result as string);
            if (newPreviews.length === validFiles.length) {
              setPreviewImages((prev) => [...prev, ...newPreviews]);
            }
          };
          reader.readAsDataURL(file);
        }
      });

      const currentImages = data.images || [];
      updateField('images', [...currentImages, ...validFiles]);
    },
    [data.images, updateField],
  );

  // Drag & Drop
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles],
  );

  // Видалення фото
  const removeImage = (index: number) => {
    const currentImages = data.images || [];
    const newImages = currentImages.filter((_, i) => i !== index);
    updateField('images', newImages);

    const newPreviews = previewImages.filter((_, i) => i !== index);
    setPreviewImages(newPreviews);
  };

  // Переміщення фото
  const moveImage = (fromIndex: number, toIndex: number) => {
    const currentImages = data.images || [];
    const newImages = [...currentImages];
    const [movedItem] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, movedItem);
    updateField('images', newImages);

    const newPreviews = [...previewImages];
    const [movedPreview] = newPreviews.splice(fromIndex, 1);
    newPreviews.splice(toIndex, 0, movedPreview);
    setPreviewImages(newPreviews);
  };

  // Розклад показів
  const updateSchedule = (
    day: string,
    timeSlots: { start: string; end: string; available: boolean }[],
  ) => {
    const currentSchedule = data.schedule?.viewingSchedule || [];
    const updatedSchedule = currentSchedule.filter((item) => item.day !== day);

    if (timeSlots.length > 0) {
      updatedSchedule.push({ day, timeSlots });
    }

    updateField('schedule', {
      ...data.schedule,
      viewingSchedule: updatedSchedule,
    });
  };

  const toggleTimeSlot = (day: string, time: string) => {
    const currentSchedule = data.schedule?.viewingSchedule || [];
    const daySchedule = currentSchedule.find((item) => item.day === day);

    if (!daySchedule) {
      updateSchedule(day, [{ start: time, end: time, available: true }]);
    } else {
      const existingSlot = daySchedule.timeSlots.find((slot) => slot.start === time);
      if (existingSlot) {
        const newTimeSlots = daySchedule.timeSlots.filter((slot) => slot.start !== time);
        updateSchedule(day, newTimeSlots);
      } else {
        const newTimeSlots = [
          ...daySchedule.timeSlots,
          { start: time, end: time, available: true },
        ];
        updateSchedule(day, newTimeSlots);
      }
    }
  };

  const isTimeSlotSelected = (day: string, time: string) => {
    const daySchedule = data.schedule?.viewingSchedule?.find((item) => item.day === day);
    return daySchedule?.timeSlots.some((slot) => slot.start === time) || false;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!data.images || data.images.length === 0) {
      newErrors.images = 'Додайте хоча б одне фото';
    }

    const hasSchedule = data.schedule?.viewingSchedule?.some(
      (day) => day.timeSlots && day.timeSlots.length > 0,
    );

    if (!hasSchedule) {
      newErrors.schedule = 'Виберіть хоча б один час для показів';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Фото та розклад показів</h2>
        <p className="text-gray-600">Завантажте фотографії та налаштуйте розклад показів</p>
      </div>

      <div className="space-y-8">
        {/* Завантаження фотографій */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">Фотографії *</label>

          {/* Drag & Drop зона */}
          <div
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
              dragActive ? 'border-brand-500 bg-brand-50' : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            <div className="text-6xl mb-4">📷</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Перетягніть фото сюди або натисніть для вибору
            </h3>
            <p className="text-gray-500 mb-4">
              Підтримуються формати: JPG, PNG, WebP. Максимум 20 фото.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors"
            >
              Вибрати файли
            </button>
          </div>

          {errors.images && <p className="text-red-500 text-sm mt-2">{errors.images}</p>}

          {/* Попередній перегляд фото */}
          {previewImages.length > 0 && (
            <div className="mt-6">
              <h4 className="text-md font-semibold text-gray-900 mb-4">
                Завантажені фото ({previewImages.length})
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {previewImages.map((preview, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border border-gray-200"
                    />

                    {/* Контроли */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex gap-2">
                        {index > 0 && (
                          <button
                            onClick={() => moveImage(index, index - 1)}
                            className="p-2 bg-white/90 hover:bg-white text-gray-700 rounded-full transition-colors"
                            title="Перемістити вліво"
                          >
                            ←
                          </button>
                        )}
                        <button
                          onClick={() => removeImage(index)}
                          className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
                          title="Видалити"
                        >
                          ✕
                        </button>
                        {index < previewImages.length - 1 && (
                          <button
                            onClick={() => moveImage(index, index + 1)}
                            className="p-2 bg-white/90 hover:bg-white text-gray-700 rounded-full transition-colors"
                            title="Перемістити вправо"
                          >
                            →
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Головне фото */}
                    {index === 0 && (
                      <div className="absolute top-2 left-2 bg-brand-500 text-white px-2 py-1 text-xs rounded">
                        Головне
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Перше фото буде головним. Використовуйте стрілки для зміни порядку.
              </p>
            </div>
          )}
        </div>

        {/* Розклад показів */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Розклад показів *
          </label>
          <p className="text-gray-600 mb-6">
            Виберіть дні та години, коли ви можете показувати об'єкт
          </p>

          <div className="bg-gray-50 p-6 rounded-xl">
            <div className="space-y-6">
              {WEEKDAYS.map((weekday) => {
                const daySchedule = data.schedule?.viewingSchedule?.find(
                  (item) => item.day === weekday.id,
                );
                const hasSelectedTimes = daySchedule?.timeSlots && daySchedule.timeSlots.length > 0;

                return (
                  <div key={weekday.id} className="border border-gray-200 rounded-lg p-4 bg-white">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-md font-semibold text-gray-900">{weekday.label}</h4>
                      {hasSelectedTimes && (
                        <span className="text-sm text-brand-500 font-medium">
                          {daySchedule.timeSlots.length} слот(и)
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                      {TIME_SLOTS.map((time) => (
                        <button
                          key={time}
                          onClick={() => toggleTimeSlot(weekday.id, time)}
                          className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                            isTimeSlotSelected(weekday.id, time)
                              ? 'bg-brand-500 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {errors.schedule && <p className="text-red-500 text-sm mt-2">{errors.schedule}</p>}
        </div>

        {/* Додаткова дата доступності */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Дата початку показів
          </label>
          <input
            type="date"
            value={data.schedule?.availableFrom || ''}
            onChange={(e) =>
              updateField('schedule', {
                ...data.schedule,
                availableFrom: e.target.value,
              })
            }
            min={new Date().toISOString().split('T')[0]}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          <p className="text-sm text-gray-500 mt-2">
            З якої дати об'єкт буде доступний для показів
          </p>
        </div>

        {/* Кнопки навігації */}
        <div className="flex justify-between pt-6 border-t border-gray-200 bg-white sticky bottom-0 z-10">
          <button
            onClick={onPrev}
            disabled={isSubmitting}
            className="px-8 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors flex items-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>←</span> Назад
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || validateForm() === false}
            className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Створення...
              </>
            ) : (
              <>
                <span>🎉</span> Опублікувати оголошення
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
