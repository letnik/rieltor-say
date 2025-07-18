'use client';

import { useState } from 'react';
import { AddListingData } from '../../shared/types';
import Step1BasicInfo from './Step1BasicInfo';
import Step2Characteristics from './Step2Characteristics';
import Step3Location from './Step3Location';
import Step4PhotosSchedule from './Step4PhotosSchedule';

const STEPS = [
  { id: 1, title: 'Базова інформація', description: 'Тип, кімнати, площа' },
  { id: 2, title: 'Характеристики', description: 'Матеріали, зручності' },
  { id: 3, title: 'Розташування', description: 'Адреса, карта, ціна' },
  { id: 4, title: 'Фото та розклад', description: 'Завантаження, покази' },
];

export default function AddListingForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<AddListingData>>({
    // Базові значення
    category: 'rent',
    currency: 'UAH',
    // Початкові значення для кроку 2
    hasBalcony: false,
    hasLoggia: false,
    hasElevator: false,
    hasGarage: false,
    hasSecurity: false,
    utilities: [],
    appliances: [],
    furniture: [],
    parkingType: 'none',
    // Початкові значення для кроку 3
    priceNegotiable: false,
    // Початкові значення для кроку 4
    images: [],
    schedule: {
      viewingSchedule: [],
    },
  });

  const updateFormData = (stepData: Partial<AddListingData>) => {
    setFormData((prev: Partial<AddListingData>) => ({ ...prev, ...stepData }));
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  const goToNextStep = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    // TODO: Відправити дані на API
    console.log('Final form data:', formData);
    alert('Оголошення успішно створено! (demo)');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1BasicInfo data={formData} onUpdate={updateFormData} onNext={goToNextStep} />;
      case 2:
        return (
          <Step2Characteristics
            data={formData}
            onUpdate={updateFormData}
            onNext={goToNextStep}
            onPrev={goToPrevStep}
          />
        );
      case 3:
        return (
          <Step3Location
            data={formData}
            onUpdate={updateFormData}
            onNext={goToNextStep}
            onPrev={goToPrevStep}
          />
        );
      case 4:
        return (
          <Step4PhotosSchedule
            data={formData}
            onUpdate={updateFormData}
            onSubmit={handleSubmit}
            onPrev={goToPrevStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="px-8 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {STEPS.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                {/* Step Circle */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold cursor-pointer transition-colors ${
                    step.id === currentStep
                      ? 'bg-brand-500 text-white'
                      : step.id < currentStep
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-500'
                  }`}
                  onClick={() => goToStep(step.id)}
                >
                  {step.id < currentStep ? (
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    step.id
                  )}
                </div>

                {/* Step Info */}
                <div className="mt-2 text-center">
                  <div
                    className={`text-sm font-medium ${
                      step.id === currentStep ? 'text-brand-500' : 'text-gray-700'
                    }`}
                  >
                    {step.title}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{step.description}</div>
                </div>
              </div>

              {/* Progress Line */}
              {index < STEPS.length - 1 && (
                <div
                  className={`w-24 h-1 mx-4 mt-[-50px] ${
                    step.id < currentStep ? 'bg-green-500' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Current Step Content */}
      <div className="p-8">{renderCurrentStep()}</div>
    </div>
  );
}
