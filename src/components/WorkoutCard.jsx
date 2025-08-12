import React, { useState } from 'react';
import Modal from './Modal';
import { exerciseDescriptions } from '../utils';

const WorkoutCard = ({ trainingPlan, workoutIndex, type, dayNum, icon, savedWeights, handleComplete, handleSave }) => {
  const { warmup, workout } = trainingPlan || {}
  const [showExerciseDescription, setShowExerciseDescription] = useState(null)
  const [weights, setWeights] = useState(savedWeights || {})

  const handleAddWeight = (title, weight) => {
    const newObject = {
      ...weights,
      [title]: weight
    }

    setWeights(newObject)
  }
  return (
    <div className="workout-container">
      {
        showExerciseDescription &&
        (
          <Modal showExerciseDescription={showExerciseDescription} handleCloseModal={() => setShowExerciseDescription(null)} />
        )
      }
      <div className="workoute-card card">
        <div className="plan-card-header">
          <p>Day {dayNum}</p>
          {icon}
        </div>
        <div className="plan-card-header">
          <h2><b>{type} Workout</b></h2>
        </div>
      </div>

      <div className="workout-grid">
        <div className="exercise-name">
          <h4>Warmup</h4>
        </div>
        <h6>Sets</h6>
        <h6>Reps</h6>
        <h6 className="weight-input">Max Weight</h6>
        {warmup.map((warmUpExercise, warmupIndex) => (
          <React.Fragment key={warmupIndex}>
            <div className='exercise-name'>
              <p>{warmupIndex + 1}. {warmUpExercise.name}</p>
              <button onClick={() => {
                setShowExerciseDescription({
                  name: warmUpExercise.name,
                  description: exerciseDescriptions[warmUpExercise.name]
                })
              }} className='help-icon'>
                <i className='fa-regular fa-circle-question'></i>
              </button>
            </div>
            <p className='exercise-info'>{warmUpExercise.sets}</p>
            <p className='exercise-info'>{warmUpExercise.reps}</p>
            <input className='weight-input' placeholder='N/A' disabled />
          </React.Fragment>
        ))}
      </div>

      <div className="workout-grid">
        <div className="exercise-name">
          <h4>Workout</h4>
        </div>
        <h6>Sets</h6>
        <h6>Reps</h6>
        <h6 className="weight-input">Max Weight</h6>
        {workout.map((workoutExercise, wIndex) => (
          <React.Fragment key={wIndex}>
            <div className='exercise-name'>
              <p>{workoutIndex + 1}. {workoutExercise.name}</p>
              <button onClick={() => {
                setShowExerciseDescription({
                  name: workoutExercise.name,
                  description: exerciseDescriptions[workoutExercise.name]
                })
              }} className='help-icon'>
                <i className='fa-regular fa-circle-question'></i>
              </button>
            </div>
            <p className='exercise-info'>{workoutExercise.sets}</p>
            <p className='exercise-info'>{workoutExercise.reps}</p>
            <input 
              value={weights[workoutExercise.name] || ''} 
              onChange={(e) => {
                handleAddWeight(workoutExercise.name, e.target.value)
              }} 
              className='weight-input' placeholder='14' />
          </React.Fragment>
        ))}
      </div>

      <div className='workout-buttons'>
        <button onClick={() => {
          handleSave(workoutIndex, { weights })
        }}>Save & Exit</button>
        <button onClick={() => {
          handleComplete(workoutIndex, { weights })
        }} disabled={Object.keys(weights).length !== workout.length }>Complete</button>
      </div>
    </div>
  )
}

export default WorkoutCard
