import React, { useEffect, useState } from 'react';
import { ArrowRight, Users, Star, Zap, Shield, Globe, ChevronRight } from 'lucide-react';
import { supabase } from '../config/supabase';

interface HomePageProps {
  navigate: (page: string) => void;
  user: any;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate, user }) => {
  const [stats, setStats] = useState({ users: 0, skills: 0, connections: 0 });
  const [recentSkills, setRecentSkills] = useState<any[]>([]);

  useEffect(() => {
    loadStats();
    loadRecentSkills();
  }, []);

  const loadStats = async () => {
    try {
      const [usersRes, skillsRes, connectionsRes] = await Promise.all([
        supabase.from('users').select('id', { count: 'exact' }),
        supabase.from('skills').select('id', { count: 'exact' }),
        supabase.from('connections').select('id', { count: 'exact' })
      ]);

      setStats({
        users: usersRes.count || 0,
        skills: skillsRes.count || 0,
        connections: connectionsRes.count || 0
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const loadRecentSkills = async () => {
    try {
      const { data } = await supabase
        .from('skills')
        .select(`
          *,
          users (name, image_url)
        `)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(6);

      setRecentSkills(data || []);
    } catch (error) {
      console.error('Error loading recent skills:', error);
    }
  };

  const features = [
    {
      icon: Users,
      title: 'Connect with Experts',
      description: 'Find skilled professionals and passionate learners in your area of interest.'
    },
    {
      icon: Star,
      title: 'Quality Assured',
      description: 'Our rating system ensures you connect with reliable and skilled individuals.'
    },
    {
      icon: Zap,
      title: 'Fast Matching',
      description: 'Advanced algorithms help you find the perfect skill match quickly.'
    },
    {
      icon: Shield,
      title: 'Secure Platform',
      description: 'Your data and interactions are protected with enterprise-grade security.'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connect with people from around the world and expand your network.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  Share Skills,
                  <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    Build Connections
                  </span>
                </h1>
                <p className="text-xl text-indigo-100 leading-relaxed max-w-2xl">
                  Join our vibrant community where knowledge flows freely. Teach what you know, learn what you need, and build meaningful connections along the way.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {!user ? (
                  <>
                    <button
                      onClick={() => navigate('register')}
                      className="group px-8 py-4 bg-white text-indigo-900 font-semibold rounded-xl hover:bg-gray-50 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <span>Get Started Free</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      onClick={() => navigate('browse')}
                      className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
                    >
                      Explore Skills
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => navigate('browse')}
                      className="group px-8 py-4 bg-white text-indigo-900 font-semibold rounded-xl hover:bg-gray-50 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <span>Browse Skills</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      onClick={() => navigate('skills')}
                      className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
                    >
                      Manage Skills
                    </button>
                  </>
                )}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">{stats.users}+</div>
                  <div className="text-indigo-200">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">{stats.skills}+</div>
                  <div className="text-indigo-200">Skills Shared</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">{stats.connections}+</div>
                  <div className="text-indigo-200">Connections Made</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="People collaborating"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
              <div className="absolute -bottom-8 -left-4 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SkillConnect?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've built the most intuitive and secure platform for skill sharing, designed to help you grow personally and professionally.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Skills Section */}
      {recentSkills.length > 0 && (
        <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Recent Skills</h2>
                <p className="text-gray-600">Discover what our community is sharing</p>
              </div>
              <button
                onClick={() => navigate('browse')}
                className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors"
              >
                <span>View All</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentSkills.map((skill) => (
                <div
                  key={skill.id}
                  className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <img
                        src={skill.users?.image_url || `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100`}
                        alt={skill.users?.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-medium text-gray-900">{skill.users?.name}</div>
                        <div className="text-sm text-gray-500">{skill.category}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center space-x-2 mb-2">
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
                        {skill.description.length > 100 
                          ? `${skill.description.substring(0, 100)}...` 
                          : skill.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{new Date(skill.created_at).toLocaleDateString()}</span>
                      <button className="text-indigo-600 hover:text-indigo-700 font-medium">
                        Learn More →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
            Join thousands of learners and experts who are already sharing knowledge and building meaningful connections.
          </p>
          {!user ? (
            <button
              onClick={() => navigate('register')}
              className="group px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-gray-50 transition-all transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Join SkillConnect Today</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          ) : (
            <button
              onClick={() => navigate('browse')}
              className="group px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-gray-50 transition-all transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Start Exploring Skills</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};