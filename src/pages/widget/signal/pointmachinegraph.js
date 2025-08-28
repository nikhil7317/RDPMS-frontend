import PropTypes from 'prop-types';
import { useState, useEffect, useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import ReactApexChart from 'react-apexcharts';
import useConfig from 'hooks/useConfig';

const CurrentTimeLineChart = (props) => {
  const theme = useTheme();
  const { mode } = useConfig();
  const {  secondary } = theme.palette.text;

  // const tsValues = Array.isArray(props.slot) ? props.slot.map(item => item.ts) : [];
  // const rmsValues = Array.isArray(props.slot) ? props.slot.map(item => item.rms) : [];
  // const rmsActualUnit = Array.isArray(props.slot) ? props.slot.map(item => item.unit) : [];
  const derivedValues = useMemo(() => {
    if (!Array.isArray(props.slot)) {
      return { tsValues: [], rmsValues: [], rmsActualUnit: [] };
    }
    debugger;
    const tsValues = props.slot ? props.slot.map(item => item.ts) : [];
    const rmsValues  = props.slot ? props.slot.map(item => parseFloat(item.rms).toFixed(2)) : [];
    const rmsActualUnit = props.slot ? props.slot.map(item => item.unit) : [];
    return { tsValues, rmsValues, rmsActualUnit };
  }, [props.slot]);

  const { tsValues, rmsValues, rmsActualUnit } = derivedValues;
  const [rmsUnit, setRmsUnit] = useState(rmsActualUnit[0] || ''); // Initialize with the first value
  const [series, setSeries] = useState([]);

  //const thresholdValueLess = 80;


 // const thresholdValueGreater =120;
  
  // Memoize the lineChartOptions to prevent unnecessary re-computations
  const options = useMemo(() => ({
    // chart options...
    chart: {
      type: 'line',
      zoom: {
        enabled: false, // Enable zooming
      },
    },
    stroke: {
      curve: 'smooth', // Use a smooth curve for the line
    },
    // Other chart options...
    animations: {
      enabled: true, // Enable chart animations
      easing: 'easeinout', // Easing function for animations (e.g., 'linear', 'easein', 'easeout', 'easeinout', etc.)
      speed: 800, // Duration of the animations in milliseconds
      animateGradually: {
        enabled: true,
        delay: 150 // Delay between series animations in milliseconds
      },
      dynamicAnimation: {
        enabled: true,
        speed: 350 // Animation speed for dynamic data changes in milliseconds
      }
    },
    colors: [theme.palette.primary.main],
    xaxis: {

      categories: tsValues.map(db_ts => new Date(db_ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })),
     
      labels: {
        style: {
          colors: [secondary]
        }
      },
      axisBorder: {
        show: true,
        color: "gray"
      },
      title: {
        text: 'Date & Time',
        style: {
          color: secondary
        }
      }
    },
    yaxis: {
      labels: {
        text: rmsUnit === 'v' ? 'Voltage' : rmsUnit === 'mA' ? 'Current' : '',
        style: {
          colors: [secondary]
        },
        formatter: function (value) {
          return value  // Use rmsUnit here in the formatter + " " + rmsUnit;
        }
      },
      axisBorder: {
        show: true,
        color: "gray"
      },
      title: {
        text: rmsUnit === 'v' ? 'Voltage' : rmsUnit === 'mA' ? 'Current' : '',
        style: {
          color: secondary
        }
      }
    },
    
    annotations: {
      xaxis:[
        {
          x: 80, // The y-value to draw the straight line
          borderColor: '#000000', // Color of the line
          borderWidth: 1,
          strokeDashArray: 2, // Optional: To make the line dashed
        },
      ],
      yaxis: [
       
        // {
        //   y: thresholdValueLess, // Your threshold value for values less than this
        //   borderColor: 'red', // Color for lines below the threshold
        //   borderWidth: 1,
        //   strokeDashArray: 1, // Optional: To make the line dashed
        //   label: {
        //     borderColor: 'red',
        //     borderWidth: 1,
        //     style: {
        //       color: '#fff',
        //       background: 'red',
        //     },
        //     text: 'Value < Threshold', // Label for lines below the threshold
        //   },
        // },
        // {
        //   y: thresholdValueGreater, // Your threshold value for values greater than this
        //   borderColor: 'green', // Color for lines above the threshold
        //   borderWidth: 1,
        //   strokeDashArray: 2, // Optional: To make the line dashed
        //   label: {
        //     borderColor: 'green',
        //     borderWidth: 1,
        //     style: {
        //       color: '#fff',
        //       background: 'green',
        //     },
        //     text: 'Value > Threshold', // Label for lines above the threshold
        //   },
        // },
      ],
    },
    grid: {
      borderColor: "gray"
    },
    tooltip: {
      theme: mode === 'dark' ? 'dark' : 'light'
    }
  }));

  useEffect(() => {
    try {
      let modifiedRmsValues = rmsValues;

      // If rmsUnit is 'mA', multiply each value by 10000
      if (rmsUnit === 'mA') {
        modifiedRmsValues = rmsValues.map(value => value * 1000);
      }

      setSeries([
        {
          name: rmsUnit,
          data: modifiedRmsValues
        }
      ]);

      if (rmsActualUnit.length > 0) {
        setRmsUnit(rmsActualUnit[0]); // Set the rmsUnit to the first value in rmsActualUnit
      }
    } catch (error) {
      console.error("Error in CurrentTimeLineChart useEffect:", error);
    }
   
  }, [rmsValues, rmsUnit]); // Make sure these dependencies are stable

  

  return (
 
    <ReactApexChart options={options} series={series} type="line" height={450} />
  );
};

CurrentTimeLineChart.propTypes = {
  slot: PropTypes.arrayOf(
    PropTypes.shape({
      ts: PropTypes.string,
      rms: PropTypes.string,
      unit: PropTypes.string,
    })
  ),
};

export default CurrentTimeLineChart;
