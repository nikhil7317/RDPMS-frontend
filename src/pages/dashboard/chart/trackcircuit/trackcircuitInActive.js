
import React from 'react';
import * as echarts from 'echarts';

const DonutChart = ({ value }) => {
   const chartRef = React.useRef(null);

   React.useEffect(() => {
      const chartDom = chartRef.current;
      const myChart = echarts.init(chartDom);

       const percentage = (value / 8) * 8;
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
               name: 'Track Circuit',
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
                        color: 'gray',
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
                     // value: 8 - percentage,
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
