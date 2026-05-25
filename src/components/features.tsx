export default function Features() {
    return (
         <section className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
                <div className="text-center mb-12 sm:mb-16">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Designed for Modern Connection</h2>
                  <p className="text-gray-600 text-base sm:text-lg">Effortless generation meets human emotion.</p>
                </div>
        
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-8">
                  {/* Feature 1 */}
                  <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <a href="/dashboard">
                       <div className="flex items-center space-x-2 text-purple-700 mb-4">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="font-medium text-sm">AI-Powered Templates</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Smart Adaptive Layouts</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">
                      Our AI analyzes your message and context to suggest the perfect visual hierarchy, color palette, and typography automatically.
                    </p>
                    <div className="bg-gradient-to-br relative from-purple-100 to-purple-50 rounded-xl h-45 sm:h-50  lg:h-60 flex items-center justify-center">
                      {/* <svg className="w-10 h-10 sm:w-12 sm:h-12 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg> */}
                      <img src="img3.jpeg" alt="image 1" className="absolute h-full w-full rounded-2xl" />
                    </div>
                    </a>
                   
                  </div>
        
                  {/* Feature 2 */}
                  <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <a href="/dashboard"><div className="flex items-center space-x-2 text-gray-600 mb-4">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-medium text-sm">Custom Uploads</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Personalized Visuals</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">
                      Drag and drop your high-resolution memories. Our system automatically enhances lighting and tone to match your chosen theme.
                    </p>
                    <div className="bg-gradient-to-br relative from-purple-100 to-purple-50 rounded-xl h-45 sm:h-50 lg:h-60 flex items-center justify-center">
                      {/* <svg className="w-10 h-10 sm:w-12 sm:h-12 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg> */}
                       <img src="img4.jpg" alt="image 1" className="absolute h-full w-full rounded-2xl" />
                    </div>
                  </a>
                    </div>
                </div>
        
                {/* Dark Feature */}
                <div className="bg-purple-500 rounded-2xl p-6 sm:p-8 lg:p-12">
                  <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                    <div className="text-center lg:text-left">
                      <div className="flex items-center justify-center lg:justify-start space-x-2 text-purple-300 mb-4">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                        <span className="font-medium text-sm">Personalized Messages</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Sentiment Synthesis</h3>
                      <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                        Never struggle for words again. Our refined NLP engine crafts messages that resonate with your specific tone, relationship, and occasion.
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-4 sm:p-6">
                      <p className="text-purple-600 italic leading-relaxed text-sm sm:text-base text-center lg:text-left">
                        "Thinking of you today. Even though the miles, your warmth reaches me like the first light of spring..."
                      </p>
                    </div>
                  </div>
                </div>
              </section>
    )}