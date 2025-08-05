import React, { useEffect, useState } from 'react';
import { Search, Filter, Users, Star, MessageCircle, ChevronDown } from 'lucide-react';
import { supabase, SKILL_CATEGORIES } from '../config/supabase';

interface BrowsePageProps {
  navigate: (page: string) => void;
  user: any;
}

export const BrowsePage: React.FC<BrowsePageProps> = ({ navigate, user }) => {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    type: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<any>(null);
  const [showConnectionModal, setShowConnectionModal] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('login');
      return;
    }
    loadSkills();
  }, [user, navigate]);

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      loadSkills();
    }, 300);

    return () => clearTimeout(delayedSearch);
  }, [filters]);

  const loadSkills = async () => {
    try {
      setLoading(true);
      let query = supabase
        .from('skills')
        .select(`
          *,
          users (
            id,
            name,
            image_url
          )
        `)
        .eq('status', 'active')
        .neq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (filters.category) {
        query = query.eq('category', filters.category);
      }

      if (filters.type) {
        query = query.eq('type', filters.type);
      }

      if (filters.search) {
        query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
      }

      const { data, error } = await query;

      if (error) throw error;
      setSkills(data || []);
    } catch (error) {
      console.error('Error loading skills:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = (skill: any) => {
    setSelectedSkill(skill);
    setShowConnectionModal(true);
  };

  const sendConnectionRequest = async () => {
    if (!selectedSkill) return;

    try {
      const { error } = await supabase.from('connections').insert([
        {
          requester_id: user.id,
          provider_id: selectedSkill.user_id,
          skill_id: selectedSkill.id,
          status: 'pending'
        }
      ]);

      if (error) throw error;

      setShowConnectionModal(false);
      setSelectedSkill(null);
      alert('Connection request sent successfully!');
    } catch (error) {
      console.error('Error sending connection request:', error);
      alert('Error sending connection request');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Skills</h1>
          <p className="text-gray-600">Discover amazing skills shared by our community</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search skills..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                  >
                    <option value="">All Categories</option>
                    {SKILL_CATEGORIES.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                  >
                    <option value="">All Types</option>
                    <option value="offer">Offers</option>
                    <option value="request">Requests</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 flex space-x-3">
                <button
                  onClick={() => setFilters({ search: '', category: '', type: '' })}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Skills Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 animate-pulse">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : skills.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No skills found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-6">
                  {/* User Info */}
                  <div className="flex items-center space-x-3 mb-4">
                    <img
                      src={skill.users?.image_url || `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100`}
                      alt={skill.users?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{skill.users?.name}</div>
                      <div className="text-sm text-gray-500">{skill.category}</div>
                    </div>
                  </div>

                  {/* Skill Info */}
                  <div className="mb-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        skill.type === 'offer' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {skill.type === 'offer' ? 'Offering' : 'Seeking'}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {skill.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {skill.description.length > 120 
                        ? `${skill.description.substring(0, 120)}...` 
                        : skill.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {new Date(skill.created_at).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => handleConnect(skill)}
                      className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Connect</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Connection Modal */}
        {showConnectionModal && selectedSkill && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Send Connection Request</h3>
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src={selectedSkill.users?.image_url || `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100`}
                    alt={selectedSkill.users?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{selectedSkill.users?.name}</div>
                    <div className="text-sm text-gray-500">{selectedSkill.category}</div>
                  </div>
                </div>
                <h4 className="font-medium text-gray-900">{selectedSkill.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{selectedSkill.description}</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowConnectionModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={sendConnectionRequest}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Send Request
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// import React, { useEffect, useState } from 'react';
// import { Search, Filter, Users, MessageCircle, ChevronDown } from 'lucide-react';
// import { supabase, SKILL_CATEGORIES } from '../config/supabase';

// interface BrowsePageProps {
//   navigate: (page: string) => void;
//   user: any;
// }

// export const BrowsePage: React.FC<BrowsePageProps> = ({ navigate, user }) => {
//   const [skills, setSkills] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [filters, setFilters] = useState({ search: '', category: '', type: '' });
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedSkill, setSelectedSkill] = useState<any>(null);
//   const [showConnectionModal, setShowConnectionModal] = useState(false);

//   useEffect(() => {
//     if (!user) {
//       navigate('login');
//       return;
//     }
//     loadSkills();
//   }, [user, navigate]);

//   useEffect(() => {
//     const delayedSearch = setTimeout(() => {
//       loadSkills();
//     }, 300);
//     return () => clearTimeout(delayedSearch);
//   }, [filters]);

//   const loadSkills = async () => {
//     try {
//       setLoading(true);
//       let query = supabase
//         .from('skills')
//         .select(`*, users ( id, name, image_url )`)
//         .eq('status', 'active')
//         .neq('user_id', user?.id)
//         .order('created_at', { ascending: false });

//       if (filters.category) query = query.eq('category', filters.category);
//       if (filters.type) query = query.eq('type', filters.type);
//       if (filters.search) {
//         query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
//       }

//       const { data, error } = await query;
//       if (error) throw error;
//       setSkills(data || []);
//     } catch (error) {
//       console.error('Error loading skills:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConnect = (skill: any) => {
//     setSelectedSkill(skill);
//     setShowConnectionModal(true);
//   };

//   const sendConnectionRequest = async () => {
//     if (!selectedSkill) return;
//     try {
//       const { error } = await supabase.from('connections').insert([{
//         requester_id: user.id,
//         provider_id: selectedSkill.user_id,
//         skill_id: selectedSkill.id,
//         status: 'pending'
//       }]);
//       if (error) throw error;
//       setShowConnectionModal(false);
//       setSelectedSkill(null);
//       alert('Connection request sent!');
//     } catch (error) {
//       console.error('Connection error:', error);
//       alert('Error sending request');
//     }
//   };

//   if (!user) return null;

//   return (
//     <div className="min-h-screen py-8 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold mb-2">Browse Skills</h1>
//           <p className="text-gray-600 dark:text-gray-400">Discover amazing skills shared by our community</p>
//         </div>

//         {/* Filters */}
//         <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
//           <div className="flex flex-col lg:flex-row gap-4">
//             <div className="flex-1 relative">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <Search className="h-5 w-5 text-gray-400" />
//               </div>
//               <input
//                 type="text"
//                 placeholder="Search skills..."
//                 value={filters.search}
//                 onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
//                 className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//               />
//             </div>
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="flex items-center space-x-2 px-4 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-100 rounded-xl transition-colors"
//             >
//               <Filter className="w-5 h-5" />
//               <span>Filters</span>
//               <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
//             </button>
//           </div>

//           {showFilters && (
//             <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
//               <div className="grid md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">Category</label>
//                   <select
//                     value={filters.category}
//                     onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
//                     className="w-full px-3 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
//                   >
//                     <option value="">All Categories</option>
//                     {SKILL_CATEGORIES.map(category => (
//                       <option key={category} value={category}>{category}</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">Type</label>
//                   <select
//                     value={filters.type}
//                     onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
//                     className="w-full px-3 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
//                   >
//                     <option value="">All Types</option>
//                     <option value="offer">Offers</option>
//                     <option value="request">Requests</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="mt-4 flex space-x-3">
//                 <button
//                   onClick={() => setFilters({ search: '', category: '', type: '' })}
//                   className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
//                 >
//                   Clear Filters
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Skills */}
//         {loading ? (
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[...Array(6)].map((_, i) => (
//               <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 animate-pulse" />
//             ))}
//           </div>
//         ) : skills.length === 0 ? (
//           <div className="text-center py-12">
//             <Users className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
//             <h3 className="text-lg font-medium mb-2">No skills found</h3>
//             <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filters</p>
//           </div>
//         ) : (
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {skills.map((skill) => (
//               <div key={skill.id} className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//                 <div className="p-6">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <img
//                       src={skill.users?.image_url || `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100`}
//                       alt={skill.users?.name}
//                       className="w-10 h-10 rounded-full object-cover"
//                     />
//                     <div className="flex-1">
//                       <div className="font-medium">{skill.users?.name}</div>
//                       <div className="text-sm text-gray-500 dark:text-gray-400">{skill.category}</div>
//                     </div>
//                   </div>

//                   <div className="mb-4">
//                     <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${
//                       skill.type === 'offer'
//                         ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
//                         : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
//                     }`}>
//                       {skill.type === 'offer' ? 'Offering' : 'Seeking'}
//                     </span>
//                     <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-600 transition-colors">{skill.title}</h3>
//                     <p className="text-sm text-gray-700 dark:text-gray-300">
//                       {skill.description.length > 120 ? `${skill.description.substring(0, 120)}...` : skill.description}
//                     </p>
//                   </div>

//                   <div className="flex justify-between items-center">
//                     <span className="text-sm text-gray-500 dark:text-gray-400">
//                       {new Date(skill.created_at).toLocaleDateString()}
//                     </span>
//                     <button
//                       onClick={() => handleConnect(skill)}
//                       className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition"
//                     >
//                       <MessageCircle className="w-4 h-4" />
//                       <span>Connect</span>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Connection Modal */}
//         {showConnectionModal && selectedSkill && (
//           <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6">
//               <h3 className="text-lg font-semibold mb-4">Send Connection Request</h3>
//               <div className="mb-6">
//                 <div className="flex items-center space-x-3 mb-3">
//                   <img
//                     src={selectedSkill.users?.image_url || `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100`}
//                     alt={selectedSkill.users?.name}
//                     className="w-10 h-10 rounded-full object-cover"
//                   />
//                   <div>
//                     <div className="font-medium">{selectedSkill.users?.name}</div>
//                     <div className="text-sm text-gray-500 dark:text-gray-400">{selectedSkill.category}</div>
//                   </div>
//                 </div>
//                 <h4 className="font-medium">{selectedSkill.title}</h4>
//                 <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{selectedSkill.description}</p>
//               </div>
//               <div className="flex space-x-3">
//                 <button
//                   onClick={() => setShowConnectionModal(false)}
//                   className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={sendConnectionRequest}
//                   className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
//                 >
//                   Send Request
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };
