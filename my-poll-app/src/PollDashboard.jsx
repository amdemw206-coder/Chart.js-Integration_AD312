import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function PollDashboard() {
  const [votes, setVotes] = useState([0, 0, 0]);
  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const handleVote = (index) => {
    const newVotes = [...votes];
    newVotes[index] += 1;
    setVotes(newVotes);
  };

  useEffect(() => {
    if (!chartInstanceRef.current) {
      chartInstanceRef.current = new Chart(canvasRef.current, {
        type: 'bar',
        data: {
          labels: ['React', 'Vue', 'Angular'],
          datasets: [{ label: 'Votes', data: votes }]
        }
      });
    } else {
      chartInstanceRef.current.data.datasets[0].data = votes;
      chartInstanceRef.current.update();
    }

    return () => {
      // Comment Verification: Attempting to run new Chart() without destroying 
      // the old one leads to "Canvas is already in use" errors because the 
      // previous instance still holds a reference to the 2D context.
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [votes]);

  return (
    <div>
      <h2>Framework Poll</h2>
      <button onClick={() => handleVote(0)}>Vote React</button>
      <button onClick={() => handleVote(1)}>Vote Vue</button>
      <button onClick={() => handleVote(2)}>Vote Angular</button>
      
      <div style={{ width: '400px', marginTop: '20px' }}>
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  );
}