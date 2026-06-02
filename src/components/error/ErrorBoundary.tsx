import React from 'react'
import { AlertTriangle, RotateCcw, ArrowRight } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Button } from '@/components/primitives/Button'

interface Props {
  children: React.ReactNode
  routeName?: string
  onReset?: () => void
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // No real telemetry — just console for demo.
    console.warn('[ErrorBoundary]', this.props.routeName ?? 'unknown', error, info.componentStack)
  }

  reset = () => {
    this.setState({ hasError: false, error: undefined })
    this.props.onReset?.()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[420px] flex items-center justify-center p-6">
          <Card padding="lg" className="max-w-md w-full text-center">
            <div className="h-12 w-12 mx-auto rounded-full bg-warn-100 text-warn-600 flex items-center justify-center mb-4">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-forest-500">
              This view didn't load
            </h2>
            <p className="mt-2 text-sm text-mist-500 leading-relaxed">
              The rest of the demo still works. Most likely a transient simulation
              issue that resolves on reset.
            </p>
            {this.state.error?.message && (
              <div className="mt-4 px-3 py-2 bg-mist-50 border border-mist-200 rounded-sm text-[0.6875rem] font-mono text-mist-400 break-all text-left">
                {this.state.error.message}
              </div>
            )}
            <div className="mt-6 flex gap-2 justify-center">
              <Button
                variant="ghost"
                onClick={this.reset}
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              >
                Reset this view
              </Button>
              <Button
                onClick={() => {
                  window.location.href = '/app'
                }}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Go to campaigns
              </Button>
            </div>
          </Card>
        </div>
      )
    }
    return this.props.children
  }
}
