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
      <Grid item xs={12} sx={{border: '2px solid black'}}>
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
                  <Typography sx={{ fontSize: '20px', fontWeight: 'bold', width: '400px' }}>UPHOME OUTDOOR UNIT</Typography>
                  <Typography sx={{ width: '400px', marginTop: '50px', fontSize: '17px' }}>VR1 = 0.00 v</Typography>
                  <Typography sx={{ width: '400px', fontSize: '17px' }}>VR2 = 0.00 v</Typography>
                  <Typography sx={{ width: '400px', fontSize: '17px' }}>RR STATUS - Normal</Typography>
               </Grid>



            </Grid>
         </MainCard>
      </Grid>
   );
}

export default LabelledTasks;
