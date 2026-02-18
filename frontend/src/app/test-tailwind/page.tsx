'use client';

export default function TestTailwindPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          🎨 Tailwind CSS Test Page
        </h1>
        
        {/* Colors */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="bg-red-500 h-20 rounded-lg flex items-center justify-center text-white font-semibold">Red</div>
            <div className="bg-blue-500 h-20 rounded-lg flex items-center justify-center text-white font-semibold">Blue</div>
            <div className="bg-green-500 h-20 rounded-lg flex items-center justify-center text-white font-semibold">Green</div>
            <div className="bg-yellow-500 h-20 rounded-lg flex items-center justify-center text-white font-semibold">Yellow</div>
            <div className="bg-purple-500 h-20 rounded-lg flex items-center justify-center text-white font-semibold">Purple</div>
            <div className="bg-pink-500 h-20 rounded-lg flex items-center justify-center text-white font-semibold">Pink</div>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Typography</h2>
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-gray-800">Heading 1</h1>
            <h2 className="text-5xl font-semibold text-gray-700">Heading 2</h2>
            <h3 className="text-4xl font-medium text-gray-600">Heading 3</h3>
            <h4 className="text-3xl font-normal text-gray-500">Heading 4</h4>
            <h5 className="text-2xl font-light text-gray-400">Heading 5</h5>
            <h6 className="text-xl font-thin text-gray-300">Heading 6</h6>
            <p className="text-lg text-gray-600 leading-relaxed">
              This is a paragraph with larger text and relaxed line height. It demonstrates how text looks with different styling options.
            </p>
            <p className="text-base text-gray-500">
              This is normal paragraph text with standard styling.
            </p>
            <p className="text-sm text-gray-400">
              This is smaller text for captions or secondary information.
            </p>
          </div>
        </section>

        {/* Buttons */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Buttons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
              Primary Button
            </button>
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
              Success Button
            </button>
            <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">
              Danger Button
            </button>
            <button className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded">
              Secondary Button
            </button>
            <button className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-bold py-2 px-4 rounded">
              Outline Button
            </button>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded">
              Warning Button
            </button>
            <button className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded">
              Info Button
            </button>
            <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-4 rounded">
              Pink Button
            </button>
          </div>
        </section>

        {/* Cards */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Card Title</h3>
              <p className="text-gray-600 mb-4">This is a sample card with some content to demonstrate styling.</p>
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Action
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Success Card</h3>
              <p className="text-gray-600 mb-4">This card has a green accent border to indicate success.</p>
              <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Success
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-xl p-6 border-l-4 border-red-500">
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Warning Card</h3>
              <p className="text-gray-600 mb-4">This card has a red accent border to indicate warning.</p>
              <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                Warning
              </button>
            </div>
          </div>
        </section>

        {/* Forms */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Form Elements</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Text Input</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter text here..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Input</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Dropdown</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Option 1</option>
                  <option>Option 2</option>
                  <option>Option 3</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Textarea</label>
                <textarea 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Enter text here..."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Alerts */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Alerts</h2>
          <div className="space-y-4">
            <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
              <strong className="font-bold">Info!</strong>
              <span className="block sm:inline"> This is an info alert.</span>
            </div>
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              <strong className="font-bold">Success!</strong>
              <span className="block sm:inline"> This is a success alert.</span>
            </div>
            <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
              <strong className="font-bold">Warning!</strong>
              <span className="block sm:inline"> This is a warning alert.</span>
            </div>
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <strong className="font-bold">Error!</strong>
              <span className="block sm:inline"> This is an error alert.</span>
            </div>
          </div>
        </section>

        {/* Spacing & Layout */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Spacing & Layout</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-100 p-4 rounded">
                <h4 className="font-semibold mb-2">Small Padding</h4>
                <p className="text-sm text-gray-600">p-4 padding</p>
              </div>
              <div className="bg-gray-200 p-6 rounded">
                <h4 className="font-semibold mb-2">Medium Padding</h4>
                <p className="text-sm text-gray-600">p-6 padding</p>
              </div>
              <div className="bg-gray-300 p-8 rounded">
                <h4 className="font-semibold mb-2">Large Padding</h4>
                <p className="text-sm text-gray-600">p-8 padding</p>
              </div>
            </div>
          </div>
        </section>

        {/* Responsive Design */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Responsive Design</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              <div className="bg-blue-500 text-white p-4 rounded text-center text-sm">
                xs
              </div>
              <div className="bg-green-500 text-white p-4 rounded text-center text-sm">
                sm
              </div>
              <div className="bg-yellow-500 text-white p-4 rounded text-center text-sm">
                md
              </div>
              <div className="bg-red-500 text-white p-4 rounded text-center text-sm">
                lg
              </div>
              <div className="bg-purple-500 text-white p-4 rounded text-center text-sm">
                xl
              </div>
              <div className="bg-pink-500 text-white p-4 rounded text-center text-sm">
                2xl
              </div>
            </div>
            <p className="text-center text-gray-600 mt-4">
              Resize your browser window to see how the grid responds to different screen sizes.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
} 