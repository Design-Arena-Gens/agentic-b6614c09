'use client'

import { useState, useEffect } from 'react'

interface Workout {
  id: string
  date: string
  exercise: string
  sets: number
  reps: number
  weight: number
}

interface Meal {
  id: string
  date: string
  name: string
  calories: number
  protein: number
  carbs: number
  fats: number
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'workouts' | 'nutrition'>('dashboard')
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [meals, setMeals] = useState<Meal[]>([])
  const [showWorkoutForm, setShowWorkoutForm] = useState(false)
  const [showMealForm, setShowMealForm] = useState(false)

  // Load data from localStorage
  useEffect(() => {
    const savedWorkouts = localStorage.getItem('workouts')
    const savedMeals = localStorage.getItem('meals')
    if (savedWorkouts) setWorkouts(JSON.parse(savedWorkouts))
    if (savedMeals) setMeals(JSON.parse(savedMeals))
  }, [])

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts))
  }, [workouts])

  useEffect(() => {
    localStorage.setItem('meals', JSON.stringify(meals))
  }, [meals])

  // Workout form
  const [workoutForm, setWorkoutForm] = useState({
    exercise: '',
    sets: '',
    reps: '',
    weight: ''
  })

  // Meal form
  const [mealForm, setMealForm] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: ''
  })

  const addWorkout = (e: React.FormEvent) => {
    e.preventDefault()
    const newWorkout: Workout = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      exercise: workoutForm.exercise,
      sets: parseInt(workoutForm.sets),
      reps: parseInt(workoutForm.reps),
      weight: parseFloat(workoutForm.weight)
    }
    setWorkouts([newWorkout, ...workouts])
    setWorkoutForm({ exercise: '', sets: '', reps: '', weight: '' })
    setShowWorkoutForm(false)
  }

  const addMeal = (e: React.FormEvent) => {
    e.preventDefault()
    const newMeal: Meal = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      name: mealForm.name,
      calories: parseInt(mealForm.calories),
      protein: parseFloat(mealForm.protein),
      carbs: parseFloat(mealForm.carbs),
      fats: parseFloat(mealForm.fats)
    }
    setMeals([newMeal, ...meals])
    setMealForm({ name: '', calories: '', protein: '', carbs: '', fats: '' })
    setShowMealForm(false)
  }

  const deleteWorkout = (id: string) => {
    setWorkouts(workouts.filter(w => w.id !== id))
  }

  const deleteMeal = (id: string) => {
    setMeals(meals.filter(m => m.id !== id))
  }

  // Calculate stats
  const todayWorkouts = workouts.filter(w => w.date === new Date().toISOString().split('T')[0])
  const todayMeals = meals.filter(m => m.date === new Date().toISOString().split('T')[0])
  const todayCalories = todayMeals.reduce((sum, m) => sum + m.calories, 0)
  const weekWorkouts = workouts.filter(w => {
    const workoutDate = new Date(w.date)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return workoutDate >= weekAgo
  }).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl font-bold">💪</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900">FitTrack</h1>
            </div>
            <div className="text-sm text-gray-600">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'dashboard'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              📊 Dashboard
            </button>
            <button
              onClick={() => setActiveTab('workouts')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'workouts'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              🏋️ Workouts
            </button>
            <button
              onClick={() => setActiveTab('nutrition')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'nutrition'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              🥗 Nutrition
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card bg-gradient-to-br from-indigo-500 to-indigo-600 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-indigo-100 text-sm font-medium">Today's Workouts</p>
                    <p className="text-3xl font-bold mt-2">{todayWorkouts.length}</p>
                  </div>
                  <div className="text-4xl">🏋️</div>
                </div>
              </div>

              <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">Calories Today</p>
                    <p className="text-3xl font-bold mt-2">{todayCalories}</p>
                  </div>
                  <div className="text-4xl">🔥</div>
                </div>
              </div>

              <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">This Week</p>
                    <p className="text-3xl font-bold mt-2">{weekWorkouts}</p>
                  </div>
                  <div className="text-4xl">📈</div>
                </div>
              </div>

              <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-medium">Total Meals</p>
                    <p className="text-3xl font-bold mt-2">{meals.length}</p>
                  </div>
                  <div className="text-4xl">🍽️</div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Workouts</h3>
                {workouts.slice(0, 5).length > 0 ? (
                  <div className="space-y-3">
                    {workouts.slice(0, 5).map(workout => (
                      <div key={workout.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{workout.exercise}</p>
                          <p className="text-sm text-gray-600">{workout.sets}×{workout.reps} @ {workout.weight}kg</p>
                        </div>
                        <span className="text-xs text-gray-500">{workout.date}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No workouts yet. Start tracking!</p>
                )}
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Meals</h3>
                {meals.slice(0, 5).length > 0 ? (
                  <div className="space-y-3">
                    {meals.slice(0, 5).map(meal => (
                      <div key={meal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{meal.name}</p>
                          <p className="text-sm text-gray-600">{meal.calories} cal • P: {meal.protein}g</p>
                        </div>
                        <span className="text-xs text-gray-500">{meal.date}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No meals logged yet. Start tracking!</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Workouts Tab */}
        {activeTab === 'workouts' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Workout Log</h2>
              <button
                onClick={() => setShowWorkoutForm(!showWorkoutForm)}
                className="btn-primary"
              >
                {showWorkoutForm ? '✕ Cancel' : '+ Add Workout'}
              </button>
            </div>

            {/* Workout Form */}
            {showWorkoutForm && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Log New Workout</h3>
                <form onSubmit={addWorkout} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Exercise</label>
                    <input
                      type="text"
                      required
                      value={workoutForm.exercise}
                      onChange={(e) => setWorkoutForm({...workoutForm, exercise: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="e.g., Bench Press"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Sets</label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={workoutForm.sets}
                        onChange={(e) => setWorkoutForm({...workoutForm, sets: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Reps</label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={workoutForm.reps}
                        onChange={(e) => setWorkoutForm({...workoutForm, reps: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.5"
                        value={workoutForm.weight}
                        onChange={(e) => setWorkoutForm({...workoutForm, weight: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Save Workout
                  </button>
                </form>
              </div>
            )}

            {/* Workout List */}
            <div className="card">
              {workouts.length > 0 ? (
                <div className="space-y-3">
                  {workouts.map(workout => (
                    <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">🏋️</span>
                          <div>
                            <p className="font-semibold text-gray-900">{workout.exercise}</p>
                            <p className="text-sm text-gray-600">
                              {workout.sets} sets × {workout.reps} reps @ {workout.weight} kg
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500">{workout.date}</span>
                        <button
                          onClick={() => deleteWorkout(workout.id)}
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No workouts logged yet</p>
                  <p className="text-gray-400 mt-2">Click "Add Workout" to get started!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Nutrition Tab */}
        {activeTab === 'nutrition' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Nutrition Tracker</h2>
              <button
                onClick={() => setShowMealForm(!showMealForm)}
                className="btn-secondary"
              >
                {showMealForm ? '✕ Cancel' : '+ Add Meal'}
              </button>
            </div>

            {/* Daily Summary */}
            {todayMeals.length > 0 && (
              <div className="card bg-gradient-to-r from-green-50 to-emerald-50">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Nutrition</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">{todayCalories}</p>
                    <p className="text-sm text-gray-600 mt-1">Calories</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-600">
                      {todayMeals.reduce((sum, m) => sum + m.protein, 0).toFixed(1)}g
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Protein</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-600">
                      {todayMeals.reduce((sum, m) => sum + m.carbs, 0).toFixed(1)}g
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Carbs</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-600">
                      {todayMeals.reduce((sum, m) => sum + m.fats, 0).toFixed(1)}g
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Fats</p>
                  </div>
                </div>
              </div>
            )}

            {/* Meal Form */}
            {showMealForm && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Log New Meal</h3>
                <form onSubmit={addMeal} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Meal Name</label>
                    <input
                      type="text"
                      required
                      value={mealForm.name}
                      onChange={(e) => setMealForm({...mealForm, name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="e.g., Chicken & Rice"
                    />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Calories</label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={mealForm.calories}
                        onChange={(e) => setMealForm({...mealForm, calories: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Protein (g)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.1"
                        value={mealForm.protein}
                        onChange={(e) => setMealForm({...mealForm, protein: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Carbs (g)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.1"
                        value={mealForm.carbs}
                        onChange={(e) => setMealForm({...mealForm, carbs: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Fats (g)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.1"
                        value={mealForm.fats}
                        onChange={(e) => setMealForm({...mealForm, fats: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-secondary w-full">
                    Save Meal
                  </button>
                </form>
              </div>
            )}

            {/* Meal List */}
            <div className="card">
              {meals.length > 0 ? (
                <div className="space-y-3">
                  {meals.map(meal => (
                    <div key={meal.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">🍽️</span>
                          <div>
                            <p className="font-semibold text-gray-900">{meal.name}</p>
                            <p className="text-sm text-gray-600">
                              {meal.calories} cal • P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fats}g
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500">{meal.date}</span>
                        <button
                          onClick={() => deleteMeal(meal.id)}
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No meals logged yet</p>
                  <p className="text-gray-400 mt-2">Click "Add Meal" to start tracking your nutrition!</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600">
            FitTrack - Your Personal Fitness Companion 💪 Track. Progress. Achieve.
          </p>
        </div>
      </footer>
    </div>
  )
}
