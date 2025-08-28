// import React from 'react';
// import * as echarts from 'echarts';

// const DonutChart = () => {
//    const chartRef = React.useRef(null);

//    React.useEffect(() => {
//       const chartDom = chartRef.current;
//       const myChart = echarts.init(chartDom);

//       const option = {
//          tooltip: {
//             trigger: 'item',
//          },
//          legend: {
//             top: '5%',
//             left: 'center',
//          },
//          series: [
//             {
//                name: 'Access From',
//                type: 'pie',
//                radius: ['40%', '70%'], // Increase the width by modifying the radius values
//                avoidLabelOverlap: false,
//                label: {
//                   show: true,
//                   position: 'center',
//                   formatter: '{c}', // Display the value in the center
//                   fontSize: 15,
//                   fontWeight: 'bold',
//                },
//                emphasis: {
//                   label: {
//                      show: true,
//                      fontSize: 40,
//                      fontWeight: 'bold',
//                   },
//                },
//                labelLine: {
//                   show: false,
//                },
//                data: [
//                   {
//                     value: 20,
//                     itemStyle: {
//                       color: '#6C5FFF', // Set your custom color here
//                     },
//                   },
//                 ],
//             },
//          ],
//       };

//       myChart.setOption(option);

//       return () => {
//          myChart.dispose();
//       };
//    }, []);

//    return <div ref={chartRef} style={{ width: '100px', height: '100px' }} />;
// };

// export default DonutChart;

// import React from 'react';
// import * as echarts from 'echarts';

// const DonutChart = ({ value, color }) => {
//    const chartRef = React.useRef(null);

//    React.useEffect(() => {
//       const chartDom = chartRef.current;
//       const myChart = echarts.init(chartDom);

//       const percentage = (value - 100) * 100; // Calculate the percentage value

//       const option = {
//          tooltip: {
//             trigger: 'item',
//          },
//          legend: {
//             top: '5%',
//             left: 'center',
//          },
//          series: [
//             {
//                name: 'Access From',
//                type: 'pie',
//                radius: ['40%', '70%'], // Increase the width by modifying the radius values
//                avoidLabelOverlap: false,
//                label: {
//                   show: true,
//                   position: 'center',
//                   formatter: `{c}%`, // Display the percentage value in the center
//                   fontSize: 15,
//                   fontWeight: 'bold',
//                },
//                emphasis: {
//                   label: {
//                      show: true,
//                      fontSize: 40,
//                      fontWeight: 'bold',
//                   },
//                },
//                labelLine: {
//                   show: false,
//                },
//                data: [
//                   {
//                     value: percentage,
//                     itemStyle: {
//                       color: color, // Set your custom color here
//                     },
//                   },
//                   {
//                     value: 100 - percentage, // Calculate the remaining percentage
//                     itemStyle: {
//                       color: 'transparent', // Set the remaining portion to be transparent
//                     },
//                   },
//                 ],
//             },
//          ],
//       };

//       myChart.setOption(option);

//       return () => {
//          myChart.dispose();
//       };
//    }, [value, color]);

//    return <div ref={chartRef} style={{ width: '100px', height: '100px' }} />;
// };

// export default DonutChart;

import React from 'react';
import * as echarts from 'echarts';

const DonutChart = ({ value }) => {
   const chartRef = React.useRef(null);

   React.useEffect(() => {
      const chartDom = chartRef.current;
      const myChart = echarts.init(chartDom);

      const percentage = (value / 100) * 100;

      const option = {
         // tooltip: {
         //    trigger: 'item',
         // },
         legend: {
            top: '5%',
            left: 'center',
         },
         series: [
            {
               name: 'LC Boom Barrier',
               type: 'pie',
               radius: ['60%', '70%'],
               avoidLabelOverlap: false,
               label: {
                  show: true,
                  position: 'center',
                  formatter: `${value}`,
                  fontSize: 15,
                  fontWeight: 'bold',
               },
               // emphasis: {
               //    label: {
               //       show: true,
               //       fontSize: 40,
               //       fontWeight: 'bold',
               //    },
               // },
               labelLine: {
                  show: false,
               },
               data: [
                  {
                     value: value,
                     itemStyle: {
                        color: '#00A9A9',
                        borderColor: 'gray',
                        borderWidth: 2, 
                     },
                     label: {
                        show: true,
                        position: 'center',
                        formatter: `${value}`,
                        fontSize: 15,
                        fontWeight: 'bold',
                     },
                  },
                  {
                     value: 100 - percentage,
                     itemStyle: {
                        color: 'white', 
                        borderColor: 'gray',  
                        borderWidth: 2,  
                     },
                  },
               ],
            },
         ],
      };

      myChart.setOption(option);

      return () => {
         myChart.dispose();
      };
   }, [value]);

   return <div ref={chartRef} style={{ width: '80px', height: '70px' }} />;
};

export default DonutChart;
