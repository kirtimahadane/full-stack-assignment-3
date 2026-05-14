import { createFileRoute } from '@tanstack/react-router'
import { FeatureComposition } from '../components/FeatureComposition'
export const Route = createFileRoute('/composition')({
  component: FeatureComposition,
})

