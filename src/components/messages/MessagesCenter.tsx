'use client';

import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import {useTranslations} from 'next-intl';
import {useMemo, useState} from 'react';

import {useAppStore} from '@/store/useAppStore';

export default function MessagesCenter() {
  const t = useTranslations('Messages');
  const threads = useAppStore((s) => s.threads);
  const activeThreadId = useAppStore((s) => s.activeThreadId);
  const setActiveThread = useAppStore((s) => s.setActiveThread);
  const sendMessage = useAppStore((s) => s.sendMessage);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) ?? null,
    [threads, activeThreadId],
  );

  const [draft, setDraft] = useState('');

  return (
    <Box>
      <Typography variant="h4" sx={{mb: 2}}>
        {t('title')}
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Card sx={{height: {md: 560}}}>
            <Box sx={{p: 2}}>
              <Typography variant="h6">{t('inbox')}</Typography>
            </Box>
            <Divider />
            <List disablePadding>
              {threads.map((thread) => (
                <ListItemButton
                  key={thread.id}
                  selected={thread.id === activeThreadId}
                  onClick={() => setActiveThread(thread.id)}
                >
                  <ListItemText
                    primary={thread.subject}
                    secondary={thread.unread ? t('unreadCount', {count: thread.unread}) : undefined}
                  />
                </ListItemButton>
              ))}
            </List>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card sx={{height: {md: 560}, display: 'flex', flexDirection: 'column'}}>
            <Box sx={{p: 2}}>
              <Typography variant="h6">{activeThread?.subject ?? t('empty')}</Typography>
            </Box>
            <Divider />

            <Box sx={{flex: 1, overflow: 'auto', p: 2}} aria-label="Message thread">
              <Stack spacing={1}>
                {activeThread?.messages.map((m) => (
                  <Box
                    key={m.id}
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: m.from === 'me' ? 'primary.main' : 'action.hover',
                      color: m.from === 'me' ? 'primary.contrastText' : 'text.primary',
                      alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start',
                      maxWidth: '85%',
                    }}
                  >
                    <Typography variant="body2">{m.body}</Typography>
                  </Box>
                ))}
              </Stack>
            </Box>

            <Divider />

            <Box sx={{p: 2}}>
              <Stack direction={{xs: 'column', sm: 'row'}} spacing={1}>
                <TextField
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={t('message')}
                  fullWidth
                  inputProps={{'aria-label': t('message')}}
                />
                <Button
                  variant="contained"
                  endIcon={<SendOutlinedIcon />}
                  disabled={!activeThread || !draft.trim()}
                  onClick={() => {
                    if (!activeThread) return;
                    sendMessage(activeThread.id, draft.trim());
                    setDraft('');
                  }}
                >
                  {t('send')}
                </Button>
              </Stack>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
