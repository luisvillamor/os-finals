/*
  SJF (non-preemptive)
  Owner: Shinya Koike

  When the CPU is free, pick the arrived process with the smallest burst
  and let it finish. Idle if nothing has arrived.
*/

// at = arrival times, bt = burst times. Results go to the lists in shared.js.
function runSJF(at, bt) {
  // Step 1: Setup
  let n = at.length;
  resetCpuData(n);          

  let done = [];                
  for (let i = 0; i < n; i++) {
    done.push(false);
  }

  let order = sortByArrival(at); 
  let time = 0;                  
  let finished = 0;            

  // Step 2: Repeat until every process has finished
  while (finished < n) {

    // Step 3: Find the arrived process with the shortest burst.
    let best = -1;             
    for (let k = 0; k < n; k++) {
      let i = order[k];
      if (done[i] === false && at[i] <= time) {
        if (best === -1 || bt[i] < bt[best]) {
          best = i;
        }
      }
    }

    if (best === -1) {
      // Step 4a: Nobody has arrived, so the CPU idles
      // Find the earliest arrival among unfinished processes
      let next = 0;
      for (let k = 0; k < n; k++) {
        let i = order[k];
        if (done[i] === false) {
          next = at[i];
          break;
        }
      }

      // Log the idle time, draw it on the Gantt chart, and jump the clock ahead
      cpuSteps.push("Time " + time + ": no process has arrived, so the CPU is idle until " + next + ".");
      addGanttBlock("Idle", time, next);
      time = next;
    } else {
      // Step 4b: Run the chosen process to completion
      let name = "P" + (best + 1); // 0-based index -> P1, P2, ...

      // Log the decision and add the process to the Gantt chart
      cpuSteps.push("Time " + time + ": " + name + " has the shortest burst time (" + bt[best] +
        "), so it runs until " + (time + bt[best]) + ".");
      addGanttBlock(name, time, time + bt[best]);

      // Step 5: Record results and update state
      startTime[best] = time;    
      time = time + bt[best];      
      completionTime[best] = time;    
      done[best] = true;               
      finished = finished + 1;
    }
  }
}