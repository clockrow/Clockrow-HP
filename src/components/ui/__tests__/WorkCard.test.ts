import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { RouterLinkStub } from 'vue-router'
import type { ContentInfo } from '@/data/works'
import type { DisplayWork } from '@/utils/workFormatter'
import WorkCard from '@/components/ui/WorkCard.vue'

const baseInfo: ContentInfo = {
  id: 'work-1',
  title: 'Test Work',
  shortDescription: 'Short description',
  description: 'Long description',
  hashtag: 'tag',
  contentType: 'web',
  mainVisualUrl: '/MV/test.png',
  labels: ['black'],
}

const work: DisplayWork = {
  info: baseInfo,
  typeLabel: 'WEB',
  scheduleText: '2025-01-01',
  eventName: 'Test Event',
  eventUrl: 'https://example.com',
  location: 'Tokyo',
  teamText: '4人',
  requiredTimeText: '約60分',
  timeLimitText: '60分',
  timestamp: 0,
}

describe('WorkCard', () => {
  it('renders work details and labels', () => {
    const wrapper = mount(WorkCard, {
      props: { work },
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
        },
      },
    })

    expect(wrapper.text()).toContain('WEB')
    expect(wrapper.text()).toContain('Test Work')
    expect(wrapper.text()).toContain('Test Event')
    expect(wrapper.text()).toContain('2025-01-01')
    expect(wrapper.text()).toContain('black')

    const link = wrapper.find('a[href="https://example.com"]')
    expect(link.exists()).toBe(true)
  })

  it('toggles expansion and ignores detail link clicks', async () => {
    const wrapper = mount(WorkCard, {
      props: { work },
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
        },
      },
    })

    const card = wrapper.get('.work-card')
    const detailLink = wrapper.getComponent(RouterLinkStub)

    expect(card.attributes('aria-expanded')).toBe('false')

    await detailLink.trigger('click')
    expect(card.attributes('aria-expanded')).toBe('false')

    await card.trigger('click')
    expect(card.classes()).toContain('is-expanded')
    expect(card.attributes('aria-expanded')).toBe('true')

    await card.trigger('click')
    expect(card.classes()).not.toContain('is-expanded')
    expect(card.attributes('aria-expanded')).toBe('false')
  })
})
