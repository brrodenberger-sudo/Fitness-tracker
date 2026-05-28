import React, { useState } from 'react';

function App() {
  // --- DAY 1 STATIC STATES (To be hooked up to input handlers on Day 2) ---
  const [userName, setUserName] = useState('');
  const [fitnessLevel, setFitnessLevel] = useState('Beginner');
  const [exerciseName, setExerciseName] = useState('');
  const [targetMuscle, setTargetMuscle] = useState('Chest');
  const [workoutDay, setWorkoutDay] = useState('Monday');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');

  // --- DAY 1 MOCK DATA (Simulating the output panel preview) ---
  const mockExercises = [
    { name: 'Bench Press', muscle: 'Chest', day: 'Monday', sets: 3, reps: 10 }
  ];

  const mockWarnings = [
    "Injury Prevention: Heavy Deadlifts are high-risk for beginners."
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', fontFamily: 'system-ui, sans-serif', padding: '20px', color: '#333' }}>
      
      {/* Pillar 6: The 3-Step Mini-Guide */}
      <header style={{ backgroundColor: '#f0f4f8', padding: '15px 20px', borderRadius: '8px', marginBottom: '20px', borderLeft: '5px solid #0070f3' }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#0070f3' }}>⭐ How to Use This App</h2>
        <ol style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.5' }}>
          <li>Fill out your profile details (Name, Fitness Level) and your exercise inputs.</li>
          <li>Click <strong>"Add Exercise"</strong> to build your schedule. Check the live warnings for safety alerts!</li>
          <li>Use the <strong>"Download Workout"</strong> button to save your routine as a file for later.</li>
        </ol>
      </header>

      {/* Pillar 5: 3-Second Rule Split Screen Main Layout */}
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        
        {/* LEFT PANEL: Inputs & Form */}
        <div style={{ flex: '1', minWidth: '350px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginTop: 0, borderBottom: '2px solid #eee', paddingBottom: '10px', color: '#1f2937' }}>📋 Input Panel</h3>
          
          {/* User Profile Info */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>User Name:</label>
            <input type="text" placeholder="Enter your name" style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Fitness Level:</label>
            <label style={{ marginRight: '15px' }}><input type="radio" name="level" defaultChecked /> Beginner</label>
            <label style={{ marginRight: '15px' }}><input type="radio" name="level" /> Intermediate</label>
            <label><input type="radio" name="level" /> Advanced</label>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />

          {/* Exercise Form Details */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Exercise Name:</label>
            <input type="text" placeholder="e.g., Squats, Pushups" style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Target Muscle:</label>
            <select style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}>
              <option>Chest</option>
              <option>Legs</option>
              <option>Back</option>
              <option>Core</option>
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Scheduled Day:</label>
            <select style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}>
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
              <option>Sunday</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Sets:</label>
              <input type="number" min="1" placeholder="3" style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Reps:</label>
              <input type="number" min="1" placeholder="10" style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            </div>
          </div>

          {/* Core Action Buttons (Pillar 4 / Pillar 5) */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <button style={{ flex: 2, padding: '10px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>Add Exercise</button>
            <button style={{ flex: 1, padding: '10px', backgroundColor: '#eaeaea', color: '#333', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Reset</button>
          </div>

          {/* Pillar 3: Save & Load Structural Elements */}
          <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
            <button style={{ flex: 1, padding: '8px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}>💾 Download Workout</button>
            <button style={{ flex: 1, padding: '8px', backgroundColor: '#6b7280', color: 'white', border: 'none', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}>📂 Load Workout</button>
          </div>
        </div>

        {/* RIGHT PANEL: Live Display & Engine Feedback */}
        <div style={{ flex: '2', minWidth: '350px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginTop: 0, borderBottom: '2px solid #eee', paddingBottom: '10px', color: '#1f2937' }}>🏋️‍♂️ Generated Workout Plan</h3>
          
          {/* Pillar 2: Smart Rules Notification Box Preview */}
          <div style={{ marginBottom: '20px' }}>
            {mockWarnings.map((warning, index) => (
              <div key={index} style={{ backgroundColor: '#fef2f2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '10px 15px', borderRadius: '6px', fontSize: '14px', marginBottom: '10px', fontWeight: '500' }}>
                ⚠️ {warning}
              </div>
            ))}
          </div>

          {/* Pillar 1: Dynamic Output Calendar Section Preview */}
          <div>
            <h4 style={{ margin: '10px 0 5px 0', color: '#4b5563' }}>Monday</h4>
            <div style={{ borderLeft: '3px solid #0070f3', paddingLeft: '15px', marginBottom: '15px' }}>
              {mockExercises.map((ex, idx) => (
                <p key={idx} style={{ margin: '5px 0' }}>
                  <strong>{ex.name}</strong> — {ex.sets} Sets x {ex.reps} Reps ({ex.muscle})
                </p>
              ))}
            </div>

            <h4 style={{ margin: '10px 0 5px 0', color: '#4b5563' }}>Tuesday</h4>
            <p style={{ fontStyle: 'italic', color: '#9ca3af', paddingLeft: '15px', margin: '5px 0' }}>No exercises scheduled.</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;