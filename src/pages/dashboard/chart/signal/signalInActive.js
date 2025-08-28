import React from 'react';
import * as echarts from 'echarts';

const DonutChart = ({ value,totvalue,color }) => {
   const chartRef = React.useRef(null);

   React.useEffect(() => {
      const chartDom = chartRef.current;
      const myChart = echarts.init(chartDom);

      //const percentage = (value / 100) * 100;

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
               name: 'Signal',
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
                     value: `${value}`,
                     itemStyle: {
                        color: color, // Set your custom color here
                        borderColor: color,  
                        borderWidth: 2,  
                     },
                  },
                  {
                     value: parseInt(totvalue) -  value, // Calculate the remaining percentage
                     itemStyle: {
                        color: 'white', // Set the remaining portion to be transparent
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
   }, [value,totvalue]);

   return <div ref={chartRef} style={{ width: '80px', height: '70px' }} />;
   
};

export default DonutChart;
