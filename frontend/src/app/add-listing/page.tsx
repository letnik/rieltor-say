'use client';

import { useState } from 'react';
import AddListingForm from '../../features/add-listing/AddListingForm';

export default function AddListingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Додати оголошення
          </h1>
          <p className="text-gray-600">
            Заповніть форму у 4 простих кроки, щоб опублікувати ваше оголошення
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <AddListingForm />
        </div>
      </div>
    </div>
  );
} 