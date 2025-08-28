// material-ui
import { Grid, Typography } from '@mui/material';

// project import
// import Avatar from 'components/@extended/Avatar';
// import LinearWithLabel from 'components/@extended/progress/LinearWithLabel';
import MainCard from 'components/MainCard';
// import Button from 'themes/overrides/Button';

// assets
// import Target from 'assets/images/analytics/target.svg';

// ==============================|| LABELLED TASKS ||============================== //

function LabelledTasks() {
   return (
      <Grid item xs={12} sx={{ border: '2px solid black' }}>
         {/* <Button variant="contained"  size="small">
            Zoom
         </Button> */}
         <MainCard sx={{
            width: '100%', height: '300px',
            '@media screen and (max-width: 768px)': {
               height: '200px'
            },
            '@media screen and (max-width: 480px)': {
               height: '200px'
            }
         }}>
            <Grid container spacing={1.25} >
               <Grid item xs={6} >
                  <Typography sx={{ fontSize: '20px', fontWeight: 'bold' }}>DOWN ADVANCE</Typography>
                  <Typography sx={{ width: '400px', marginTop: '70px', fontSize: '20px' }}>Unit-A 1650: System Normal(No Error)</Typography>
               </Grid>




            </Grid>
         </MainCard>
      </Grid>
   );
}

export default LabelledTasks;
