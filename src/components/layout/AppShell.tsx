'use client';

import MenuIcon from '@mui/icons-material/Menu';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import {useTheme} from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import {useLocale, useTranslations} from 'next-intl';
import {useState, type ReactNode} from 'react';

import LocaleToggleButton from '@/components/common/LocaleToggleButton';
import ThemeToggleButton from '@/components/common/ThemeToggleButton';
import {Link, usePathname} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {useAppStore} from '@/store/useAppStore';

import {navItems} from './navItems';

const drawerWidth = 280;

export default function AppShell({children}: {children: ReactNode}) {
  const theme = useTheme();
  const tCommon = useTranslations('Common');
  const tNav = useTranslations('Nav');
  const pathname = usePathname();
  const locale = useLocale() as Locale;

  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const unreadCount = useAppStore((s) =>
    s.threads.reduce((acc, t) => acc + t.unread, 0),
  );

  const anchor = theme.direction === 'rtl' ? 'right' : 'left';

  const currentTitleKey = navItems.find((item) => item.href === pathname)?.labelKey ?? 'dashboard';

  const appBarOffset = isMdUp
    ? {
        width: `calc(100% - ${drawerWidth}px)`,
        ...(anchor === 'left'
          ? {marginLeft: `${drawerWidth}px`}
          : {marginRight: `${drawerWidth}px`}),
      }
    : {};

  const drawer = (
    <Box>
      <Toolbar>
        <Typography variant="h6" noWrap component="div">
          {tCommon('appName')}
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {navItems.map(({href, labelKey, Icon}) => {
          const selected = pathname === href;

          const icon =
            labelKey === 'messages' ? (
              <Badge color="secondary" badgeContent={unreadCount} max={99}>
                <Icon />
              </Badge>
            ) : (
              <Icon />
            );

          return (
            <ListItemButton
              key={href}
              component={Link}
              href={href}
              selected={selected}
              onClick={() => setMobileOpen(false)}
            >
              <ListItemIcon>{icon}</ListItemIcon>
              <ListItemText primary={tNav(labelKey)} />
            </ListItemButton>
          );
        })}
      </List>
      <Divider />
      <Box sx={{px: 2, py: 1, color: 'text.secondary'}}>
        <Typography variant="caption">
          {locale === 'ar'
            ? 'واجهة تجريبية (RTL أولاً)'
            : 'Prototype shell (RTL-first)'}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{display: 'flex', minHeight: '100vh'}}>
      <AppBar position="fixed" sx={{...appBarOffset}} color="default" elevation={0}>
        <Toolbar>
          {!isMdUp && (
            <IconButton
              color="inherit"
              aria-label={tCommon('openMenu')}
              edge="start"
              onClick={() => setMobileOpen(true)}
              sx={{mr: 1}}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Typography variant="h6" component="div" sx={{flexGrow: 1, fontWeight: 700}}>
            {tNav(currentTitleKey)}
          </Typography>

          <LocaleToggleButton />
          <ThemeToggleButton />
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{width: {md: drawerWidth}, flexShrink: {md: 0}}}>
        <Drawer
          variant={isMdUp ? 'permanent' : 'temporary'}
          open={isMdUp ? true : mobileOpen}
          onClose={() => setMobileOpen(false)}
          anchor={anchor}
          ModalProps={{keepMounted: true}}
          sx={{
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: {xs: 2, md: 3},
          width: {md: `calc(100% - ${drawerWidth}px)`},
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
