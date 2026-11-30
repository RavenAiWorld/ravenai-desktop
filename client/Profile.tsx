import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { ArrowUpRight, LogOut, ShieldCheck } from 'lucide-react'
import { api, date, site, useApi } from './native'
import type { User } from './types'
import { Badge, Empty, ErrorMessage, Field, KeyValue, Loading, useAction, useNotice } from './ui'

interface Subscription {
  id: number
  group_name: string
  status: string
  daily_progress: number | null
  weekly_progress: number | null
  monthly_progress: number | null
  expires_at: string | null
  days_remaining: number | null
}

export default function Profile({ user, onLogout }: { user: User; onLogout: () => void }) {
  const [name, setName] = useState(user.username)
  const [tab, setTab] = useState('profile')
  const action = useAction()
  const cache = useQueryClient()
  const notice = useNotice()
  const subs = useApi<{ subscriptions: Subscription[]; active_count: number }>(
    '/subscriptions/summary',
    tab === 'subscriptions',
  )

  return (
    <>
      <div className="profile-hero">
        <span className="avatar large">{(user.username || user.email).slice(0, 1).toUpperCase()}</span>
        <div className="profile-hero-meta">
          <div className="profile-hero-title">
            <h2>{user.username || 'Ravenai 用户'}</h2>
            <Badge value={user.status} />
            <span className="pill pill-mono">并发 {user.concurrency}</span>
          </div>
          <p>{user.email}</p>
        </div>
        <span className="spacer" />
        <button onClick={onLogout}>
          <LogOut size={15} />
          退出登录
        </button>
      </div>

      <div className="tabs">
        {[
          ['profile', '账号资料'],
          ['subscriptions', '我的订阅'],
        ].map(([id, text]) => (
          <button
            key={id}
            className={tab === id ? 'selected' : ''}
            onClick={() => {
              action.setError('')
              setTab(id)
            }}
          >
            {text}
          </button>
        ))}
      </div>

      <ErrorMessage error={action.error} />

      {tab === 'profile' && (
        <>
          <div className="profile-grid">
            <div className="card card-pad">
              <h3 style={{ marginTop: 0 }}>基本资料</h3>
              <form
                onSubmit={e => {
                  e.preventDefault()
                  void action.run(async () => {
                    await api('/user', 'PUT', { username: name.trim() })
                    await cache.invalidateQueries()
                    notice('账号资料已更新')
                  })
                }}
              >
                <Field label="显示名称">
                  <input value={name} required maxLength={100} onChange={e => setName(e.target.value)} />
                </Field>
                <button className="primary" disabled={action.busy || !name.trim() || name === user.username}>
                  保存资料
                </button>
              </form>
            </div>

            <div className="card card-pad">
              <h3 style={{ marginTop: 0 }}>账号信息</h3>
              <div className="kv-group" style={{ marginBottom: 0 }}>
                <KeyValue label="邮箱">{user.email}</KeyValue>
                <KeyValue label="账号状态">
                  <Badge value={user.status} />
                </KeyValue>
                <KeyValue label="并发数">
                  <span className="mono">{user.concurrency}</span>
                </KeyValue>
                <KeyValue label="注册时间">
                  <span className="mono">{date(user.created_at)}</span>
                </KeyValue>
              </div>
            </div>
          </div>

          <div className="security-card">
            <div className="security-icon">
              <ShieldCheck size={20} />
            </div>
            <div>
              <strong>账号安全与会话管理</strong>
              <small>修改登录密码、配置双重验证（2FA）及管理全部设备会话</small>
            </div>
            <button onClick={() => action.run(() => site('/profile'))}>
              管理
              <ArrowUpRight size={15} />
            </button>
          </div>
        </>
      )}

      {tab === 'subscriptions' && (
        <>
          <ErrorMessage error={subs.error} retry={() => subs.refetch()} />
          {subs.isPending ? (
            <Loading label="正在加载订阅状态" />
          ) : !subs.data?.subscriptions.length ? (
            <div className="card">
              <Empty title="暂无订阅" detail="前往官网了解包月与专属分组套餐。" />
            </div>
          ) : (
            <div className="subscription-list">
              {subs.data.subscriptions.map(item => (
                <article key={item.id} className="subscription-card">
                  <div className="section-title">
                    <h3>{item.group_name}</h3>
                    <Badge value={item.status} />
                  </div>
                  <p className="muted small mono">{item.expires_at ? `${date(item.expires_at)} 到期` : '长期有效'}</p>
                  {(
                    [
                      ['每日额度', item.daily_progress],
                      ['每周额度', item.weekly_progress],
                      ['每月额度', item.monthly_progress],
                    ] as const
                  ).map(([title, value]) =>
                    value == null ? null : (
                      <div className="progress-row" key={title}>
                        <span>{title}</span>
                        <div className="progress-track" role="progressbar" aria-valuenow={Math.min(100, value)} aria-valuemin={0} aria-valuemax={100}>
                          <div className="progress-fill" style={{ width: `${Math.min(100, value)}%` }} />
                        </div>
                        <span>{value.toFixed(1)}%</span>
                      </div>
                    ),
                  )}
                </article>
              ))}
            </div>
          )}
          <div style={{ marginTop: 16 }}>
            <button onClick={() => action.run(() => site('/purchase'))}>
              查看订阅套餐
              <ArrowUpRight size={15} />
            </button>
          </div>
        </>
      )}

    </>
  )
}
