'use client'

import { Heart, Globe, Award } from 'lucide-react'

interface TraitsSectionProps {
  traits: {
    languages: string[]
    hobbies: string[]
    specialize_in: string | null
    interested_in: string[]
    mentoring_categories: string[]
  } | null
}

export function TraitsSection({ traits }: TraitsSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Heart className="h-5 w-5 text-purple-600" />
          Traits & Interests
        </h2>
        <button className="text-sm text-blue-600 hover:text-blue-700">
          Edit Traits
        </button>
      </div>

      {traits ? (
        <div className="space-y-6">
          {/* Languages */}
          {traits.languages && traits.languages.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {traits.languages.map((language, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {language}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Specializations */}
          {traits.specialize_in && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">I specialize in</h3>
              <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{traits.specialize_in}</p>
            </div>
          )}

          {/* Interests */}
          {traits.interested_in && traits.interested_in.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Interested in learning</h3>
              <div className="flex flex-wrap gap-2">
                {traits.interested_in.map((interest, index) => (
                  <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    {interest.replace('_', ' ')}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Mentoring Categories */}
          {traits.mentoring_categories && traits.mentoring_categories.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Award className="h-4 w-4" />
                Mentoring Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {traits.mentoring_categories.map((category, index) => (
                  <span key={index} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                    {category.replace('_', ' ')}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Hobbies */}
          {traits.hobbies && traits.hobbies.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Hobbies & Interests</h3>
              <div className="flex flex-wrap gap-2">
                {traits.hobbies.map((hobby, index) => (
                  <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <Heart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No traits or interests added yet</p>
          <button className="mt-2 text-blue-600 hover:text-blue-700">
            Add your traits and interests
          </button>
        </div>
      )}
    </div>
  )
}