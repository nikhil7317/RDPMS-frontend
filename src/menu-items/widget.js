// assets
import { DatabaseOutlined, IdcardOutlined, LineChartOutlined } from '@ant-design/icons';

// third-party
import { FormattedMessage } from 'react-intl';
import RvHookupTwoToneIcon from '@mui/icons-material/RvHookupTwoTone';

// icons
const icons = {
  LineChartOutlined,
  IdcardOutlined,
  DatabaseOutlined,
  RvHookupTwoToneIcon
};

// ==============================|| AxleCounter ITEMS - DASHBOARD ||============================== //

const widget = {
  id: 'group-widget',
  title: 'Axle Counter',
  type: 'group',
  icon: icons.RvHookupTwoToneIcon,
  children: [
    {
      id: 'dashboard',
      title: 'Axle Counter',
      type: 'collapse',
      icon: icons.RvHookupTwoToneIcon,
      children: [
        {
          id: 'axleCountAtGlance',
          title: 'Axle Counter',
          type: 'item',
          url: '/widget/axleCountAtGlance',
          icon: icons.RvHookupTwoToneIcon
        },
        {
          id: 'Axle Counter At Glance',
          title: <FormattedMessage id="Axle Counter At Glance" />,
          type: 'item',
          url: '/widget/axleCounter',
          icon: icons.RvHookupTwoToneIcon
        }
      ]
    }
  ]
};

// const widget = {
//   path: '/',
//   children: [
//     {
//       path: '/',
//       // element: (
//       //   <AuthGuard>
//       //     <MainLayout />
//       //   </AuthGuard>
//       // ),
//       children: [
//         {
//           path: 'dashboard',
//           children: [
//             {
//               id: 'AxleCounter',
//               title: <FormattedMessage id="AxleCounter" />,
//               type: 'item',
//               url: '/widget/axleCounter',
//               icon: icons.IdcardOutlined
//             },
//             {
//               id: 'axleCountAtGlance',
//               title: <FormattedMessage id="AxleCountAtGlance" />,
//               type: 'item',
//               url: '/widget/axleCountAtGlance',
//               icon: icons.DatabaseOutlined
//             },
//           ]
//         },
//       ]
//     }

//   ]
// }

export default widget;
