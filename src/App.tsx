import { useState } from 'react';
import { Play, Info, Search, Languages, Star, Calendar, MonitorPlay, Download, Sparkles, X, Upload, ListVideo, Plus, Check } from 'lucide-react';
import { movies } from './data';
import { motion, AnimatePresence } from 'motion/react';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [featuredLanguage, setFeaturedLanguage] = useState(movies[0].dubbed_languages[0]);
  const [isConvertModalOpen, setIsConvertModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [playlist, setPlaylist] = useState<number[]>([]);
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);

  const togglePlaylist = (id: number) => {
    setPlaylist(prev => prev.includes(id) ? prev.filter(movieId => movieId !== id) : [...prev, id]);
  };

  const genres = ['All', ...new Set(movies.map((m) => m.genre))];
  const allLanguages = ['All', ...new Set(movies.flatMap((m) => [m.original_language, ...m.dubbed_languages]))];
  const featuredMovie = movies[0]; // Dragon Warrior

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre;
    const matchesLanguage = selectedLanguage === 'All' || movie.original_language === selectedLanguage || movie.dubbed_languages.includes(selectedLanguage);
    return matchesSearch && matchesGenre && matchesLanguage;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-red-500/30 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MonitorPlay className="w-8 h-8 text-red-500" />
            <span className="text-xl font-bold tracking-tight">Dubbed<span className="text-red-500">Stream</span></span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-6 text-sm font-medium text-gray-300 items-center">
              <a href="#" className="hover:text-white transition-colors">Home</a>
              <a href="#" className="text-white">Hindi Dubbed</a>
              <a href="#" className="hover:text-white transition-colors">Anime</a>
              <a href="#" className="hover:text-white transition-colors">Latest</a>
              <button 
                onClick={() => setIsPlaylistModalOpen(true)}
                className="flex items-center gap-2 text-white hover:text-red-400 transition-colors ml-2"
              >
                <ListVideo className="w-5 h-5" />
                <span className="hidden lg:inline">Playlist</span>
                {playlist.length > 0 && (
                  <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold ml-1">{playlist.length}</span>
                )}
              </button>
              <button 
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-4 py-2 rounded-full transition-colors ml-2"
              >
                <Upload className="w-4 h-4" />
                Upload
              </button>
            </div>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/10 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all w-48 md:w-64 placeholder:text-gray-500"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[80vh] w-full">
        <div className="absolute inset-0">
          <img
            src={featuredMovie.poster}
            alt={featuredMovie.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        </div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mt-20"
          >
            <div className="flex items-center gap-3 text-sm font-medium mb-4">
              <span className="px-2.5 py-1 bg-red-500 text-white rounded text-xs tracking-wider uppercase">{featuredMovie.genre}</span>
              <span className="flex items-center gap-1 text-gray-300"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {featuredMovie.rating}</span>
              <span className="flex items-center gap-1 text-gray-300"><Calendar className="w-4 h-4" /> {featuredMovie.year}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-balance shadow-black/50 drop-shadow-lg">
              {featuredMovie.title}
            </h1>
            <div className="flex items-center gap-2 mb-8 text-gray-300 text-sm">
              <Languages className="w-4 h-4 text-gray-400" />
              <span>Dubbed in: </span>
              <div className="flex gap-2">
                {featuredMovie.dubbed_languages.map(lang => (
                  <span key={lang} className="text-white border border-white/20 px-2 py-0.5 rounded-sm bg-white/5">{lang}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 bg-white text-black rounded-md pr-3 transition-colors hover:bg-gray-200">
                <button className="flex items-center gap-2 px-6 py-3 font-semibold rounded-l-md outline-none">
                  <Play className="w-5 h-5 fill-black" />
                  Play Now
                </button>
                <div className="w-px h-6 bg-gray-300"></div>
                <div className="relative">
                  <select 
                    value={featuredLanguage}
                    onChange={(e) => setFeaturedLanguage(e.target.value)}
                    className="appearance-none bg-transparent py-3 pl-3 pr-6 font-semibold cursor-pointer outline-none text-sm"
                  >
                    {featuredMovie.dubbed_languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center text-black">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white/20 text-white rounded-md pr-3 transition-colors hover:bg-white/30 backdrop-blur-sm border border-white/10">
                <button className="flex items-center gap-2 px-6 py-3 font-semibold rounded-l-md outline-none">
                  <Download className="w-5 h-5" />
                  Download
                </button>
                <div className="w-px h-6 bg-white/30"></div>
                <div className="relative">
                  <select 
                    defaultValue={featuredMovie.dubbed_languages[0]}
                    className="appearance-none bg-transparent py-3 pl-3 pr-6 font-semibold cursor-pointer outline-none text-sm text-white [&>option]:text-black"
                  >
                    {featuredMovie.dubbed_languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center text-white">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              <button className="flex items-center gap-2 bg-white/10 text-white px-8 py-3 rounded-md font-semibold hover:bg-white/20 backdrop-blur-sm transition-colors border border-white/10">
                <Info className="w-5 h-5" />
                More Info
              </button>
              <button 
                onClick={() => setIsConvertModalOpen(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white px-8 py-3 rounded-md font-semibold hover:from-purple-500/30 hover:to-pink-500/30 backdrop-blur-sm transition-colors border border-purple-500/30 group"
              >
                <Sparkles className="w-5 h-5 text-purple-400 group-hover:text-purple-300 transition-colors" />
                AI Convert
              </button>
              <button 
                onClick={() => togglePlaylist(featuredMovie.id)}
                className="flex items-center gap-2 bg-white/10 text-white p-3 rounded-md hover:bg-white/20 backdrop-blur-sm transition-colors border border-white/10"
                title={playlist.includes(featuredMovie.id) ? "Remove from Playlist" : "Add to Playlist"}
              >
                {playlist.includes(featuredMovie.id) ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 -mt-20">
        
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 items-start md:items-center justify-between">
          {/* Genre Filter */}
          <div className="flex gap-3 overflow-x-auto pb-4 md:pb-0 scrollbar-hide max-w-full">
            {genres.map(genre => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedGenre === genre
                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/20'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          {/* Language Filter */}
          <div className="relative min-w-[200px] shrink-0">
            <div className="relative">
              <Languages className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="appearance-none w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-white cursor-pointer [&>option]:text-black"
              >
                {allLanguages.map(lang => (
                  <option key={lang} value={lang}>{lang === 'All' ? 'All Languages' : lang}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Movie Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            Trending <span className="text-red-500">Dubbed</span>
          </h2>
          {filteredMovies.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <MonitorPlay className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="text-lg">No movies found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {filteredMovies.map((movie, index) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  key={movie.id}
                  className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[2/3] bg-gray-900 ring-1 ring-white/10 hover:ring-red-500/50 transition-all"
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-100 group-hover:opacity-90 transition-opacity flex flex-col justify-end p-4">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex items-center gap-2 mb-2">
                         <span className="px-1.5 py-0.5 bg-red-500/80 text-white rounded-[3px] text-[10px] font-bold tracking-wider uppercase backdrop-blur-md">{movie.genre}</span>
                         <span className="flex items-center gap-1 text-[11px] font-medium text-gray-300"><Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {movie.rating}</span>
                      </div>
                      <h3 className="font-bold text-white leading-tight mb-1">{movie.title}</h3>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {movie.dubbed_languages.map(lang => (
                          <span key={lang} className="text-[10px] text-gray-300 bg-white/10 px-1.5 py-0.5 rounded-sm">{lang}</span>
                        ))}
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="flex-1 py-2 bg-white/20 hover:bg-red-600 backdrop-blur-md rounded-md flex items-center justify-center gap-1 text-xs font-semibold transition-colors">
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Watch
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); togglePlaylist(movie.id); }}
                          className="w-8 shrink-0 py-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-md flex items-center justify-center text-white transition-colors"
                          title={playlist.includes(movie.id) ? "Remove from Playlist" : "Add to Playlist"}
                        >
                          {playlist.includes(movie.id) ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setIsConvertModalOpen(true); }}
                          className="flex-1 py-2 bg-purple-500/20 hover:bg-purple-500/40 backdrop-blur-md rounded-md flex items-center justify-center gap-1 text-xs font-semibold transition-colors text-purple-300"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Convert
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20 bg-black/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MonitorPlay className="w-6 h-6 text-gray-700" />
            <span className="text-lg font-bold tracking-tight text-gray-700">Dubbed<span className="text-red-900">Stream</span></span>
          </div>
          <p>© {new Date().getFullYear()} DubbedStream. All rights reserved.</p>
          <p className="mt-2">Free Hindi dubbed movies and anime streaming platform.</p>
        </div>
      </footer>

      {/* WhatsApp Floating Action Button */}
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#1ebe57] text-white p-4 rounded-full shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-all hover:scale-110 z-50 group flex items-center gap-0 overflow-hidden"
      >
        <WhatsAppIcon className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 ease-in-out font-medium text-sm">
          Request a Movie
        </span>
      </a>

      {/* AI Convert Modal */}
      <AnimatePresence>
        {isConvertModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsConvertModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 sm:p-8">
                <button 
                  onClick={() => setIsConvertModalOpen(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-500/20 rounded-xl">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">AI Language Conversion</h3>
                    <p className="text-sm text-gray-400">Powered by Gemini AI</p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Target Language</label>
                    <div className="relative">
                      <Languages className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-white cursor-pointer [&>option]:text-black">
                        <option value="">Select a language...</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                        <option value="it">Italian</option>
                        <option value="ar">Arabic</option>
                        <option value="zh">Chinese (Mandarin)</option>
                        <option value="ja">Japanese</option>
                        <option value="ko">Korean</option>
                        <option value="hi">Hindi</option>
                        <option value="ur">Urdu</option>
                        <option value="bn">Bengali</option>
                        <option value="ru">Russian</option>
                        <option value="pt">Portuguese</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Voice Style</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="py-2.5 px-4 rounded-xl border border-purple-500 bg-purple-500/10 text-purple-300 text-sm font-medium transition-all">Natural</button>
                      <button className="py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 text-sm font-medium transition-all">Expressive</button>
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-start gap-3">
                      <Info className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-purple-300/80 leading-relaxed">
                        AI conversion may take a few minutes depending on video length. The generated audio will automatically sync with lip movements.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button 
                    onClick={() => {
                      alert("AI conversion started! You will be notified when the dubbed video is ready.");
                      setIsConvertModalOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Start Conversion
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUploadModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 sm:p-8">
                <button 
                  onClick={() => setIsUploadModalOpen(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-red-500/20 rounded-xl">
                    <Upload className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Upload Video</h3>
                    <p className="text-sm text-gray-400">Share your dubbed movies</p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-red-500/50 hover:bg-white/5 transition-all cursor-pointer">
                    <Upload className="w-10 h-10 text-gray-500 mx-auto mb-3" />
                    <p className="text-sm font-medium text-gray-300 mb-1">Click to browse or drag & drop</p>
                    <p className="text-xs text-gray-500">MP4, WebM or OGG (Max 2GB)</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Movie Title</label>
                    <input type="text" placeholder="e.g., Space Hunters" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-white placeholder:text-gray-500" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Dubbed Language</label>
                    <div className="relative">
                      <Languages className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-white cursor-pointer [&>option]:text-black">
                        <option value="">Select a language...</option>
                        <option value="hi">Hindi</option>
                        <option value="ur">Urdu</option>
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button 
                    onClick={() => {
                      alert("Upload started!");
                      setIsUploadModalOpen(false);
                    }}
                    className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-red-500/25 hover:shadow-red-500/40 flex items-center justify-center gap-2"
                  >
                    <Upload className="w-5 h-5" />
                    Start Upload
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Playlist Modal */}
      <AnimatePresence>
        {isPlaylistModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPlaylistModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-gray-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="p-6 sm:p-8 border-b border-white/10 shrink-0">
                <button 
                  onClick={() => setIsPlaylistModalOpen(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-red-500/20 rounded-xl">
                    <ListVideo className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Your Playlist</h3>
                    <p className="text-sm text-gray-400">{playlist.length} {playlist.length === 1 ? 'movie' : 'movies'} saved</p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto">
                {playlist.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ListVideo className="w-8 h-8 text-gray-500" />
                    </div>
                    <h4 className="text-lg font-medium text-white mb-2">Your playlist is empty</h4>
                    <p className="text-sm text-gray-400 max-w-sm mx-auto">
                      Explore our collection and add your favorite dubbed movies to watch them later.
                    </p>
                    <button 
                      onClick={() => setIsPlaylistModalOpen(false)}
                      className="mt-6 px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full text-sm font-medium transition-colors"
                    >
                      Browse Movies
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {playlist.map(id => {
                      const movie = movies.find(m => m.id === id);
                      if (!movie) return null;
                      return (
                        <div key={id} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
                          <div className="w-24 shrink-0 rounded-lg overflow-hidden aspect-[2/3] bg-gray-800">
                            <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0 py-1">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-lg font-bold text-white truncate">{movie.title}</h4>
                              <button 
                                onClick={() => togglePlaylist(id)}
                                className="text-gray-400 hover:text-red-400 p-1.5 rounded-full hover:bg-red-500/10 transition-colors"
                                title="Remove"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-gray-400">
                              <span className="text-red-400 font-medium">{movie.genre}</span>
                              <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />{movie.rating}</span>
                              <span>{movie.year}</span>
                            </div>
                            <div className="mt-3 flex gap-2">
                              <button className="flex items-center gap-1.5 px-4 py-1.5 bg-white/10 hover:bg-red-600 text-white text-xs font-semibold rounded-md transition-colors">
                                <Play className="w-3.5 h-3.5 fill-current" />
                                Watch
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
