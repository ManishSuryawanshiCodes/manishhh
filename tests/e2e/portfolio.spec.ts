import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('Portfolio E2E, Accessibility & Resilience', () => {
  test('navigation, cluster selection, and /work/:slug case study flow', async ({ page }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: /Full-Stack & GenAI Systems/i }),
    ).toBeVisible()

    // Verify lazy-mounted WebGL canvas renders cleanly with telemetry probe and 1 draw call
    await page.waitForFunction(
      () => {
        const perf = (window as unknown as { __EMBEDDING_PERF__?: { fps: number; points: number; drawCalls: number } }).__EMBEDDING_PERF__
        return Boolean(perf && perf.points > 0)
      },
      undefined,
      { timeout: 12000 },
    )
    const webglPerf = await page.evaluate(
      () =>
        (
          window as unknown as {
            __EMBEDDING_PERF__?: {
              fps: number
              points: number
              drawCalls: number
              dpr: number
              reducedMotion: boolean
            }
          }
        ).__EMBEDDING_PERF__,
    )
    expect(webglPerf?.points).toBeGreaterThanOrEqual(8000)
    expect(webglPerf?.drawCalls).toBe(1)
    expect(webglPerf?.reducedMotion).toBe(false)

    // Ensure no horizontal overflow on desktop
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(desktopOverflow).toBe(false)

    // Ensure no dead "#" links exist anywhere on the page
    const deadLinksCount = await page.locator('a[href="#"]').count()
    expect(deadLinksCount).toBe(0)

    // Select Coffee House POS cluster and open its case study page
    await page.getByRole('button', { name: /Coffee House POS/i }).click()
    await page.getByRole('link', { name: /Open Case Study/i }).click()

    await expect(page).toHaveURL(/\/work\/coffee-house-pos$/)
    await expect(page.getByRole('heading', { name: 'Coffee House POS', level: 1 })).toBeVisible()
    await expect(page.getByRole('link', { name: /View Source on GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/ManishSuryawanshiCodes/coffee-house',
    )

    // Next Case Study navigation works cleanly
    await page.getByRole('link', { name: /Inspect 03/i }).click()
    await expect(page).toHaveURL(/\/work\/bookzone-pos-inventory$/)

    // Return to home
    await page.getByRole('link', { name: /Back to Selected Work/i }).click()
    await expect(page).toHaveURL(/\/#work$/)

    expect(pageErrors).toEqual([])
  })

  test('command palette keyboard navigation, focus trap, and no duplicate glyph', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    const triggerBtn = page.getByRole('button', { name: /Search commands/i }).first()
    const triggerText = (await triggerBtn.innerText()).replace(/\s+/g, ' ').trim()
    expect(triggerText).not.toContain('⌘ ⌘K')

    await triggerBtn.click()

    const dialog = page.getByRole('dialog', { name: 'Quick command palette' })
    await expect(dialog).toBeVisible()

    const searchInput = dialog.getByRole('textbox', { name: 'Search commands' })
    await expect(searchInput).toBeFocused()

    // Focus stays trapped within the dialog on Shift+Tab
    await page.keyboard.press('Shift+Tab')
    const activeInsideDialog = await dialog.evaluate((el) =>
      el.contains(document.activeElement),
    )
    expect(activeInsideDialog).toBe(true)

    // Escape closes dialog and restores focus to trigger button
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(triggerBtn).toBeFocused()

    // Re-open with keyboard shortcut and navigate to a case study
    await page.keyboard.press('Control+k')
    await expect(dialog).toBeVisible()
    await searchInput.fill('BookZone')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/work\/bookzone-pos-inventory$/)
  })

  test('contact form validation and Formspree submission', async ({ page }) => {
    await page.route('https://formspree.io/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, next: '/thanks' }),
      })
    })

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    const submitBtn = page.getByRole('button', { name: 'Send Message' })
    await submitBtn.scrollIntoViewIfNeeded()
    await submitBtn.click()

    await expect(page.getByText('Enter your name.')).toBeVisible()
    await expect(page.getByText('Enter a valid email address.')).toBeVisible()
    await expect(page.getByText('Add at least 10 characters.')).toBeVisible()

    await page.getByRole('textbox', { name: 'Name' }).fill('Priya Deshmukh')
    await page.getByRole('textbox', { name: 'Email' }).fill('priya@example.com')
    await page
      .getByRole('textbox', { name: 'Message' })
      .fill('Interested in discussing a Full-Stack AI role.')
    await submitBtn.click()

    await expect(page.getByRole('heading', { name: 'Message Sent' })).toBeVisible()
  })

  test('no-WebGL fallback renders static poster cleanly without errors', async ({ page }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    await page.addInitScript(() => {
      const origGetContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (
        contextId: string,
        ...args: unknown[]
      ) {
        if (contextId === 'webgl' || contextId === 'webgl2' || contextId === 'experimental-webgl') {
          return null
        }
        return origGetContext.apply(this, [contextId, ...args] as Parameters<typeof origGetContext>)
      }
    })

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    await expect(page.locator('.embedding-poster-fallback')).toBeVisible()
    await expect(page.locator('canvas')).toHaveCount(0)
    await expect(
      page.getByRole('heading', { name: /Full-Stack & GenAI Systems/i }),
    ).toBeVisible()

    expect(pageErrors).toEqual([])
  })

  test('WCAG 2.1 AA accessibility, reduced-motion, and mobile viewport', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    // Reduced-motion count-up metrics render final values immediately
    await expect(page.getByText('<800ms').first()).toBeVisible()
    await expect(page.getByText('1,000+').first()).toBeVisible()

    // Mobile horizontal overflow check
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(mobileOverflow).toBe(false)

    // Mobile nav toggle & Escape close
    const menuBtn = page.getByRole('button', { name: 'Open navigation menu' })
    await menuBtn.click()
    await expect(page.locator('#mobile-nav-panel')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#mobile-nav-panel')).toBeHidden()
    await expect(menuBtn).toBeFocused()

    // Run axe-core WCAG 2.1 AA audit on Home and Case Study route
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const homeAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(homeAxe.violations).toEqual([])

    await page.goto('/work/rag-ai-mca-assistant')
    const caseAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(caseAxe.violations).toEqual([])
  })
})
