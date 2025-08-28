// material-ui
import { Grid, Typography } from '@mui/material';

// project import
// import Avatar from 'components/@extended/Avatar';
// import LinearWithLabel from 'components/@extended/progress/LinearWithLabel';
import MainCard from 'components/MainCard';

// assets
// import Target from 'assets/images/analytics/target.svg';

// ==============================|| LABELLED TASKS ||============================== //

function LabelledTasks() {
   return (
      <Grid item xs={12} sx={{ border: '2px solid black' }}>
         <MainCard sx={{
            width: '100%', height: '300px',
            '@media screen and (max-width: 768px)': {
               height: '200px'
            },
            '@media screen and (max-width: 480px)': {
               height: '200px'
            }
         }}>
            <Grid container spacing={1.25}>
               <Grid item xs={6}>
                  <Typography sx={{ fontSize: '20px', fontWeight: 'bold' }}>UL1T</Typography>
                  <Typography sx={{ width: '400px', marginTop: '50px', fontSize: '20px' }}>DS:HEALTHY</Typography>
                  <Typography sx={{ width: '400px', fontSize: '20px' }}>ANALYSIS:Normal</Typography>
                  <Typography sx={{ width: '400px', fontSize: '20px' }}>CORRECTIVE MEASURE:NA</Typography>
                  <Typography sx={{ width: '400px', fontSize: '20px' }}>US:HEALTHY</Typography>
                  <Typography sx={{ width: '400px', fontSize: '20px' }}>ANALYSIS:Normal</Typography>
                  <Typography sx={{ width: '400px', fontSize: '20px' }}>CORRECTIVE MEASURE:NA</Typography>
               </Grid>



            </Grid>
         </MainCard>
      </Grid>
   );
}

export default LabelledTasks;
