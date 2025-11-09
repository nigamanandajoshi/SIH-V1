export default function PMHeader() {
  return (
    <header className="w-full bg-white">
      {/* Top bar with language and accessibility */}
      <div className="bg-gray-900 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span>🇮🇳 भारत सरकार / Government Of India</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:text-orange-500">A-</button>
            <button className="hover:text-orange-500">A</button>
            <button className="hover:text-orange-500">A+</button>
            <span>|</span>
            <select className="bg-gray-900 text-white">
              <option>English</option>
              <option>हिंदी</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main header with logo and buttons */}
      <div className="border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">MCA</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-orange-500">PM</h1>
              <p className="text-xs text-gray-600">Internship</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-orange-500 text-white px-6 py-2 rounded font-semibold hover:bg-orange-600">
              Youth Registration
            </button>
            <button className="bg-orange-500 text-white px-6 py-2 rounded font-semibold hover:bg-orange-600">
              Login
            </button>
          </div>
        </div>

        {/* Navigation menu */}
        <div className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 flex gap-8 text-sm font-semibold py-3">
            <a href="#" className="hover:text-orange-500">
              HOME
            </a>
            <a href="#" className="hover:text-orange-500">
              GUIDELINES/DOCUMENTATIONS
            </a>
            <a href="#" className="hover:text-orange-500">
              GALLERY
            </a>
            <a href="#" className="hover:text-orange-500">
              ELIGIBILITY
            </a>
            <a href="#" className="hover:text-orange-500">
              MOBILE APP
            </a>
            <a href="#" className="hover:text-orange-500">
              SUPPORT
            </a>
          </div>
        </div>
      </div>

      {/* Notification bar */}
      <div className="bg-blue-50 text-blue-900 px-4 py-2 text-sm border-b">
        <div className="max-w-7xl mx-auto">
          Check your dashboard, email, and SMS regularly for updates. Link Aadhaar with Your Bank Account - Now Easier!
        </div>
      </div>
    </header>
  )
}
