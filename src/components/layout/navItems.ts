import type {SvgIconComponent} from '@mui/icons-material';
import AnalyticsOutlinedIcon from '@mui/icons-material/AnalyticsOutlined';
import BiotechOutlinedIcon from '@mui/icons-material/BiotechOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';
import MessageOutlinedIcon from '@mui/icons-material/MessageOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import ThreeDRotationOutlinedIcon from '@mui/icons-material/ThreeDRotationOutlined';

export type NavItem = {
  href: string;
  labelKey:
    | 'dashboard'
    | 'patients'
    | 'appointments'
    | 'staff'
    | 'billing'
    | 'pharmacy'
    | 'lab'
    | 'diagnostics3d'
    | 'reports'
    | 'messages'
    | 'settings';
  Icon: SvgIconComponent;
};

export const navItems: NavItem[] = [
  {href: '/', labelKey: 'dashboard', Icon: DashboardOutlinedIcon},
  {href: '/patients', labelKey: 'patients', Icon: PeopleAltOutlinedIcon},
  {href: '/appointments', labelKey: 'appointments', Icon: CalendarMonthOutlinedIcon},
  {href: '/staff', labelKey: 'staff', Icon: MedicalServicesOutlinedIcon},
  {href: '/billing', labelKey: 'billing', Icon: PaymentsOutlinedIcon},
  {href: '/pharmacy', labelKey: 'pharmacy', Icon: StorefrontOutlinedIcon},
  {href: '/lab', labelKey: 'lab', Icon: BiotechOutlinedIcon},
  {href: '/3d-diagnostics', labelKey: 'diagnostics3d', Icon: ThreeDRotationOutlinedIcon},
  {href: '/reports', labelKey: 'reports', Icon: AnalyticsOutlinedIcon},
  {href: '/messages', labelKey: 'messages', Icon: MessageOutlinedIcon},
  {href: '/settings', labelKey: 'settings', Icon: SettingsOutlinedIcon},
];
