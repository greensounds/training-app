import { useState, useEffect } from 'react';
import {workoutProgram as training_plan} from '../utils/index'
import WorkoutCard from './WorkoutCard';

const Grid = () => {
  const [selectedWorkout, setSelectedWorkout] = useState(null)
  const [savedWorkouts, setSavedWorkouts] = useState(null)
  const completedWorkout = Object.keys(savedWorkouts || {}).filter((item) => {
    const entry = savedWorkouts[item]
    return entry.isComplete
  });

  const handleSave = (index, data) => {
    //save to LocalStorage
    const newObj = {
      ...savedWorkouts,
      [index]: {
        ...data,
        isComplete: !!data.isComplete || !!savedWorkouts?.[index]?.isComplete
      }
    }

    setSavedWorkouts(newObj)
    localStorage.setItem('brogram', JSON.stringify(newObj))
    setSelectedWorkout(null)
  }

  const handleComplete = (index, data) => {
    //complete a workout
    const newObj = {...data};
    newObj.isComplete = true;
    handleSave(index, newObj)
  }

  useEffect(() => {
    if(!localStorage) return

    let savedData = {}
    if(localStorage.getItem('brogram')) {
      savedData = JSON.parse(localStorage.getItem('brogram'))
    }

    setSavedWorkouts(savedData)
  }, [])

  return (
    <div className="training-plan-grid">
      { Object.keys(training_plan).map((workout, workoutIndex) => {
        const isLocked = workoutIndex === 0 ? 
          false : 
          !completedWorkout.includes(`${workoutIndex - 1}`)
        const type = workoutIndex % 3 === 0 ? 'Push' : workoutIndex % 3 === 1 ? "Pull" : "Legs"
        const trainingPlan = training_plan[workoutIndex];

        const dayNum = ((workoutIndex / 8) <= 1) ? '0' + (workoutIndex + 1) : workoutIndex + 1
        const icon = workoutIndex % 3 === 0 ? (
          <i className='fa-solid fa-dumbbell'></i>
        ) : (
          workoutIndex % 3 === 1 ? (
            <i className='fa-solid fa-weight-hanging'></i>
          ) : (
             <i className='fa-solid fa-bolt'></i>
          )
        )

        if (workoutIndex === selectedWorkout) {
          return (
            <WorkoutCard 
              key={workoutIndex} 
              trainingPlan={trainingPlan} 
              type={type} 
              workoutIndex={workoutIndex} 
              dayNum={dayNum}
              icon={icon}
              handleComplete={handleComplete}
              handleSave={handleSave}
              savedWeights={savedWorkouts?.[workoutIndex]?.weights}
            />
          )
        }

        return (
           <button onClick={() => {
            if(isLocked) return 
              setSelectedWorkout(workoutIndex)
            }} 
            className={'card plan-card ' + (isLocked ? 'inactive' : '')} key={workoutIndex}>
          <div className='plan-card-header'>
            <p>Day {dayNum}</p>
          </div>
          {isLocked ? (
            <i className='fa-solid fa-lock'></i>
          ) : (icon)}
          <div className='plan-card-header'> 
            <h4><b>{type}</b></h4>
          </div>
        </button>
        )
      })}
    </div>
  )
}

export default Grid
