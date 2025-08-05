import React, { useEffect, useState } from 'react';
import { MessageCircle, Check, X, Star, Clock, CheckCircle } from 'lucide-react';
import { supabase } from '../config/supabase';

interface ConnectionsPageProps {
  navigate: (page: string) => void;
  user: any;
}

export const ConnectionsPage: React.FC<ConnectionsPageProps> = ({ navigate, user }) => {
  const [connections, setConnections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedConnection, setSelectedConnection] = useState<any>(null);
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('login');
      return;
    }
    loadConnections();
  }, [user, navigate]);

  const loadConnections = async () => {
    try {
      const { data, error } = await supabase
        .from('connections')
        .select(`
          *,
          skills (
            id,
            title,
            description,
            category,
            type
          ),
          requester:users!requester_id (
            id,
            name,
            image_url
          ),
          provider:users!provider_id (
            id,
            name,
            image_url
          )
        `)
        .or(`requester_id.eq.${user.id},provider_id.eq.${user.id}`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setConnections(data || []);
    } catch (error) {
      console.error('Error loading connections:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateConnectionStatus = async (connectionId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('connections')
        .update({ status })
        .eq('id', connectionId);

      if (error) throw error;
      loadConnections();
    } catch (error) {
      console.error('Error updating connection:', error);
      alert('Error updating connection');
    }
  };

  const submitReview = async () => {
    if (!selectedConnection) return;

    try {
      const { error } = await supabase
        .from('reviews')
        .insert([{
          connection_id: selectedConnection.id,
          reviewer_id: user.id,
          rating: reviewData.rating,
          comment: reviewData.comment || null
        }]);

      if (error) throw error;

      setShowReviewModal(false);
      setSelectedConnection(null);
      setReviewData({ rating: 5, comment: '' });
      alert('Review submitted successfully!');
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Error submitting review');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'accepted': return <Check className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <X className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const filteredConnections = connections.filter(connection => {
    if (activeTab === 'all') return true;
    return connection.status === activeTab;
  });

  const tabs = [
    { id: 'all', label: 'All', count: connections.length },
    { id: 'pending', label: 'Pending', count: connections.filter(c => c.status === 'pending').length },
    { id: 'accepted', label: 'Accepted', count: connections.filter(c => c.status === 'accepted').length },
    { id: 'completed', label: 'Completed', count: connections.filter(c => c.status === 'completed').length }
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Connections</h1>
          <p className="text-gray-600">Manage your skill exchange connections</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                      activeTab === tab.id
                        ? 'bg-indigo-100 text-indigo-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Connections */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 animate-pulse">
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-6 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredConnections.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No connections found</h3>
            <p className="text-gray-600 mb-6">Start by browsing skills and making connections</p>
            <button
              onClick={() => navigate('browse')}
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Browse Skills
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredConnections.map((connection) => {
              const isRequester = connection.requester_id === user.id;
              const otherUser = isRequester ? connection.provider : connection.requester;
              const role = isRequester ? 'Requesting' : 'Providing';

              return (
                <div
                  key={connection.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-2">
                        <span className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(connection.status)}`}>
                          {getStatusIcon(connection.status)}
                          <span className="capitalize">{connection.status}</span>
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 font-medium">{role}</span>
                    </div>

                    {/* Other User */}
                    <div className="flex items-center space-x-3 mb-4">
                      <img
                        src={otherUser?.image_url || `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100`}
                        alt={otherUser?.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{otherUser?.name}</div>
                        <div className="text-sm text-gray-500">{connection.skills?.category}</div>
                      </div>
                    </div>

                    {/* Skill Info */}
                    <div className="mb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">{connection.skills?.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {connection.skills?.description?.length > 80 
                          ? `${connection.skills.description.substring(0, 80)}...` 
                          : connection.skills?.description}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">
                        {new Date(connection.created_at).toLocaleDateString()}
                      </span>
                      
                      <div className="flex space-x-2">
                        {connection.status === 'pending' && !isRequester && (
                          <>
                            <button
                              onClick={() => updateConnectionStatus(connection.id, 'accepted')}
                              className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                              title="Accept"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => updateConnectionStatus(connection.id, 'rejected')}
                              className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                              title="Reject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        
                        {connection.status === 'accepted' && (
                          <button
                            onClick={() => updateConnectionStatus(connection.id, 'completed')}
                            className="px-3 py-1 bg-blue-100 text-blue-600 text-sm font-medium rounded-lg hover:bg-blue-200 transition-colors"
                          >
                            Mark Complete
                          </button>
                        )}
                        
                        {connection.status === 'completed' && (
                          <button
                            onClick={() => {
                              setSelectedConnection(connection);
                              setShowReviewModal(true);
                            }}
                            className="flex items-center space-x-1 px-3 py-1 bg-yellow-100 text-yellow-600 text-sm font-medium rounded-lg hover:bg-yellow-200 transition-colors"
                          >
                            <Star className="w-3 h-3" />
                            <span>Review</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Review Modal */}
        {showReviewModal && selectedConnection && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Review</h3>
              
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src={selectedConnection.provider?.image_url || `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100`}
                    alt={selectedConnection.provider?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{selectedConnection.provider?.name}</div>
                    <div className="text-sm text-gray-500">{selectedConnection.skills?.title}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setReviewData(prev => ({ ...prev, rating: star }))}
                        className={`p-1 ${
                          star <= reviewData.rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      >
                        <Star className="w-6 h-6 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                  <textarea
                    rows={3}
                    value={reviewData.comment}
                    onChange={(e) => setReviewData(prev => ({ ...prev, comment: e.target.value }))}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Share your experience..."
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={submitReview}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Submit Review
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
// import { MessageCircle, Check, X, Star, Clock, CheckCircle } from 'lucide-react';
// import { supabase } from '../config/supabase';

// interface ConnectionsPageProps {
//   navigate: (page: string) => void;
//   user: any;
// }

// export const ConnectionsPage: React.FC<ConnectionsPageProps> = ({ navigate, user }) => {
//   const [connections, setConnections] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('all');
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [selectedConnection, setSelectedConnection] = useState<any>(null);
//   const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

//   useEffect(() => {
//     if (!user) {
//       navigate('login');
//       return;
//     }
//     loadConnections();
//   }, [user, navigate]);

//   const loadConnections = async () => {
//     try {
//       const { data, error } = await supabase
//         .from('connections')
//         .select(`
//           *,
//           skills (
//             id, title, description, category, type
//           ),
//           requester:users!requester_id (
//             id, name, image_url
//           ),
//           provider:users!provider_id (
//             id, name, image_url
//           )
//         `)
//         .or(`requester_id.eq.${user.id},provider_id.eq.${user.id}`)
//         .order('created_at', { ascending: false });

//       if (error) throw error;
//       setConnections(data || []);
//     } catch (error) {
//       console.error('Error loading connections:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateConnectionStatus = async (connectionId: string, status: string) => {
//     try {
//       const { error } = await supabase
//         .from('connections')
//         .update({ status })
//         .eq('id', connectionId);
//       if (error) throw error;
//       loadConnections();
//     } catch (error) {
//       console.error('Error updating connection:', error);
//     }
//   };

//   const submitReview = async () => {
//     if (!selectedConnection) return;

//     try {
//       const { error } = await supabase.from('reviews').insert([
//         {
//           connection_id: selectedConnection.id,
//           reviewer_id: user.id,
//           rating: reviewData.rating,
//           comment: reviewData.comment || null,
//         },
//       ]);

//       if (error) throw error;

//       setShowReviewModal(false);
//       setSelectedConnection(null);
//       setReviewData({ rating: 5, comment: '' });
//     } catch (error) {
//       console.error('Error submitting review:', error);
//     }
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
//       case 'accepted':
//         return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
//       case 'completed':
//         return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
//       case 'rejected':
//         return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
//       default:
//         return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
//     }
//   };

//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case 'pending':
//         return <Clock className="w-4 h-4" />;
//       case 'accepted':
//         return <Check className="w-4 h-4" />;
//       case 'completed':
//         return <CheckCircle className="w-4 h-4" />;
//       case 'rejected':
//         return <X className="w-4 h-4" />;
//       default:
//         return <Clock className="w-4 h-4" />;
//     }
//   };

//   const filteredConnections = connections.filter((c) =>
//     activeTab === 'all' ? true : c.status === activeTab
//   );

//   const tabs = [
//     { id: 'all', label: 'All', count: connections.length },
//     { id: 'pending', label: 'Pending', count: connections.filter(c => c.status === 'pending').length },
//     { id: 'accepted', label: 'Accepted', count: connections.filter(c => c.status === 'accepted').length },
//     { id: 'completed', label: 'Completed', count: connections.filter(c => c.status === 'completed').length },
//   ];

//   return (
//     <div className="min-h-screen py-8 bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold mb-2">My Connections</h1>
//           <p className="text-gray-600 dark:text-gray-300">Manage your skill exchange connections</p>
//         </div>

//         <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
//           <nav className="-mb-px flex space-x-8">
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`py-2 px-1 border-b-2 font-medium text-sm ${
//                   activeTab === tab.id
//                     ? 'border-indigo-500 text-indigo-600'
//                     : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300'
//                 }`}
//               >
//                 {tab.label}
//                 {tab.count > 0 && (
//                   <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
//                     activeTab === tab.id
//                       ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300'
//                       : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'
//                   }`}>
//                     {tab.count}
//                   </span>
//                 )}
//               </button>
//             ))}
//           </nav>
//         </div>

//         {filteredConnections.length === 0 ? (
//           <p className="text-center text-gray-500 dark:text-gray-400">No connections found.</p>
//         ) : (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredConnections.map((connection) => {
//               const skill = connection.skills;
//               const partner = connection.requester.id === user.id
//                 ? connection.provider
//                 : connection.requester;

//               return (
//                 <div
//                   key={connection.id}
//                   className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition-all"
//                 >
//                   <div className="flex items-center space-x-3 mb-3">
//                     <img
//                       src={partner.image_url && partner.image_url.startsWith('http')
//                         ? partner.image_url
//                         : 'https://via.placeholder.com/40'}
//                       alt={partner.name}
//                       className="w-10 h-10 rounded-full object-cover"
//                       onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/40')}
//                     />
//                     <div>
//                       <p className="font-semibold">{partner.name}</p>
//                       <p className="text-sm text-gray-500 dark:text-gray-400">
//                         {skill.category} • {skill.type}
//                       </p>
//                     </div>
//                     <div className={`ml-auto flex items-center space-x-1 text-xs px-2 py-1 rounded-full ${getStatusColor(connection.status)}`}>
//                       {getStatusIcon(connection.status)}
//                       <span className="capitalize">{connection.status}</span>
//                     </div>
//                   </div>

//                   <h3 className="text-lg font-bold mb-1">{skill.title}</h3>
//                   <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">{skill.description}</p>

//                   {connection.status === 'accepted' && (
//                     <button
//                       onClick={() => {
//                         setSelectedConnection(connection);
//                         setShowReviewModal(true);
//                       }}
//                       className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm"
//                     >
//                       Leave Review
//                     </button>
//                   )}

//                   {connection.status === 'pending' && connection.requester_id === user.id && (
//                     <p className="text-xs text-gray-500 dark:text-gray-400">Waiting for response</p>
//                   )}

//                   {connection.status === 'pending' && connection.provider_id === user.id && (
//                     <div className="flex space-x-2">
//                       <button
//                         onClick={() => updateConnectionStatus(connection.id, 'accepted')}
//                         className="px-2 py-1 text-sm text-green-600 dark:text-green-400 border border-green-600 dark:border-green-400 rounded hover:bg-green-50 dark:hover:bg-green-900"
//                       >
//                         Accept
//                       </button>
//                       <button
//                         onClick={() => updateConnectionStatus(connection.id, 'rejected')}
//                         className="px-2 py-1 text-sm text-red-600 dark:text-red-400 border border-red-600 dark:border-red-400 rounded hover:bg-red-50 dark:hover:bg-red-900"
//                       >
//                         Reject
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// import React, { useEffect, useState } from 'react';
// import { MessageCircle, Check, X, Star, Clock, CheckCircle } from 'lucide-react';
// import { supabase } from '../config/supabase';

// interface ConnectionsPageProps {
//   navigate: (page: string) => void;
//   user: any;
// }

// export const ConnectionsPage: React.FC<ConnectionsPageProps> = ({ navigate, user }) => {
//   const [connections, setConnections] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('all');
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [selectedConnection, setSelectedConnection] = useState<any>(null);
//   const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

//   useEffect(() => {
//     if (!user) {
//       navigate('login');
//       return;
//     }
//     loadConnections();
//   }, [user, navigate]);

//   const loadConnections = async () => {
//     try {
//       const { data, error } = await supabase
//         .from('connections')
//         .select(`
//           *,
//           skills (
//             id, title, description, category, type
//           ),
//           requester:users!requester_id (
//             id, name, image_url
//           ),
//           provider:users!provider_id (
//             id, name, image_url
//           )
//         `)
//         .or(`requester_id.eq.${user.id},provider_id.eq.${user.id}`)
//         .order('created_at', { ascending: false });

//       if (error) throw error;
//       setConnections(data || []);
//     } catch (error) {
//       console.error('Error loading connections:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateConnectionStatus = async (connectionId: string, status: string) => {
//     try {
//       const { error } = await supabase
//         .from('connections')
//         .update({ status })
//         .eq('id', connectionId);
//       if (error) throw error;
//       loadConnections();
//     } catch (error) {
//       console.error('Error updating connection:', error);
//     }
//   };

//   const submitReview = async () => {
//     if (!selectedConnection) return;

//     try {
//       const { error } = await supabase.from('reviews').insert([
//         {
//           connection_id: selectedConnection.id,
//           reviewer_id: user.id,
//           rating: reviewData.rating,
//           comment: reviewData.comment || null,
//         },
//       ]);

//       if (error) throw error;

//       setShowReviewModal(false);
//       setSelectedConnection(null);
//       setReviewData({ rating: 5, comment: '' });
//     } catch (error) {
//       console.error('Error submitting review:', error);
//     }
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
//       case 'accepted':
//         return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
//       case 'completed':
//         return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
//       case 'rejected':
//         return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
//       default:
//         return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
//     }
//   };

//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case 'pending':
//         return <Clock className="w-4 h-4" />;
//       case 'accepted':
//         return <Check className="w-4 h-4" />;
//       case 'completed':
//         return <CheckCircle className="w-4 h-4" />;
//       case 'rejected':
//         return <X className="w-4 h-4" />;
//       default:
//         return <Clock className="w-4 h-4" />;
//     }
//   };

//   const filteredConnections = connections.filter((c) =>
//     activeTab === 'all' ? true : c.status === activeTab
//   );

//   const tabs = [
//     { id: 'all', label: 'All', count: connections.length },
//     { id: 'pending', label: 'Pending', count: connections.filter(c => c.status === 'pending').length },
//     { id: 'accepted', label: 'Accepted', count: connections.filter(c => c.status === 'accepted').length },
//     { id: 'completed', label: 'Completed', count: connections.filter(c => c.status === 'completed').length },
//   ];

//   return (
//     <div className="min-h-screen py-8 bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold mb-2">My Connections</h1>
//           <p className="text-gray-600 dark:text-gray-300">Manage your skill exchange connections</p>
//         </div>

//         <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
//           <nav className="-mb-px flex space-x-8">
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`py-2 px-1 border-b-2 font-medium text-sm ${
//                   activeTab === tab.id
//                     ? 'border-indigo-500 text-indigo-600'
//                     : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300'
//                 }`}
//               >
//                 {tab.label}
//                 {tab.count > 0 && (
//                   <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
//                     activeTab === tab.id
//                       ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300'
//                       : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'
//                   }`}>
//                     {tab.count}
//                   </span>
//                 )}
//               </button>
//             ))}
//           </nav>
//         </div>

//         {filteredConnections.length === 0 ? (
//           <p className="text-center text-gray-500 dark:text-gray-400">No connections found.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredConnections.map((connection) => {
//               const skill = connection.skills;
//               const partner = connection.requester.id === user.id ? connection.provider : connection.requester;

//               return (
//                 <div
//                   key={connection.id}
//                   className="flex flex-col h-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
//                 >
//                   <div className="flex items-center space-x-3 mb-4">
//                     <img
//                       src={partner.image_url && partner.image_url.startsWith('http') ? partner.image_url : 'https://via.placeholder.com/64'}
//                       alt={partner.name}
//                       className="w-12 h-12 rounded-full object-cover"
//                       onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/64')}
//                     />
//                     <div>
//                       <p className="font-semibold text-base text-gray-900 dark:text-white">{partner.name}</p>
//                       <p className="text-sm text-gray-500 dark:text-gray-400">{skill.category} • {skill.type}</p>
//                     </div>
//                   </div>
//                   <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-1">{skill.title}</h3>
//                   <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{skill.description}</p>

//                   <div className="mt-auto flex justify-between items-center">
//                     {connection.status === 'accepted' && (
//                       <button
//                         onClick={() => {
//                           setSelectedConnection(connection);
//                           setShowReviewModal(true);
//                         }}
//                         className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm"
//                       >
//                         Leave Review
//                       </button>
//                     )}

//                     {connection.status === 'pending' && connection.requester_id === user.id && (
//                       <p className="text-xs text-gray-500 dark:text-gray-400">Waiting for response</p>
//                     )}

//                     {connection.status === 'pending' && connection.provider_id === user.id && (
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => updateConnectionStatus(connection.id, 'accepted')}
//                           className="px-2 py-1 text-sm text-green-600 dark:text-green-400 border border-green-600 dark:border-green-400 rounded hover:bg-green-50 dark:hover:bg-green-900"
//                         >
//                           Accept
//                         </button>
//                         <button
//                           onClick={() => updateConnectionStatus(connection.id, 'rejected')}
//                           className="px-2 py-1 text-sm text-red-600 dark:text-red-400 border border-red-600 dark:border-red-400 rounded hover:bg-red-50 dark:hover:bg-red-900"
//                         >
//                           Reject
//                         </button>
//                       </div>
//                     )}

//                     <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded-full ${getStatusColor(connection.status)}`}>
//                       {getStatusIcon(connection.status)}
//                       <span className="capitalize">{connection.status}</span>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

