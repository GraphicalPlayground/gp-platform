// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import type { TrackData } from '../types';
import { buildPlaceholderResume } from './helpers';

export const ADVANCED_GPU_TRACK: TrackData = {
  id: 'track-advanced-gpu',
  slug: 'advanced-gpu-techniques',
  code: 'TRK-04',
  title: 'Advanced GPU Techniques',
  subtitle: 'Meshlets, virtualized geometry, hardware ray tracing & Gaussian splatting',
  description:
    'Bridge the gap between hobby renderers and AAA studio pipelines with GPU-driven culling, Nanite-style LODs, RT, and radiance fields.',
  difficulty: 'advanced',
  tags: ['Mesh Shaders', 'Ray Tracing', 'Gaussian Splatting', 'GPU-Driven'],
  modules: [
    {
      id: 'mod-mesh-shaders',
      slug: 'mesh-shaders-and-virtualized-geometry',
      trackSlug: 'advanced-gpu-techniques',
      code: 'MOD-01',
      title: 'Mesh Shaders & Virtualized Geometry',
      description: 'Task/mesh shader pipelines, meshlet clustering, Hi-Z occlusion culling, and DAG LODs.',
      difficulty: 'advanced',
      tags: ['Mesh Shaders', 'GPU-Driven', 'Vulkan'],
      estimatedMinutes: 95,
      lessons: [
        {
          id: 'lesson-meshlet-clustering',
          slug: 'meshlet-clustering-and-culling',
          title: 'Meshlet Clustering & Task/Mesh Shaders',
          order: 1,
          estimatedMinutes: 35,
          difficulty: 'advanced',
          tags: ['Mesh Shaders', 'GPU-Driven', 'Vulkan'],
          summary: 'Replace fixed input assemblers with compute-like task & mesh workgroups.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Meshlet Clustering & Task/Mesh Shaders',
            'Instead of pulling vertices one by one, mesh shaders process compact 64-vertex **meshlets** and cull entire clusters via bounding cones before emitting triangles.',
            [
              'Partition arbitrary meshes into 64-vertex / 124-triangle meshlets.',
              'Cull invisible meshlets inside the **Task Shader** using frustum and cone tests.',
              'Emit compact vertex & primitive indices in the **Mesh Shader**.'
            ],
            'EmitMeshTasksEXT(visible_meshlet_count, 1, 1);'
          ),
          resources: [{ label: 'Using Mesh Shaders for Continuous LOD - SIGGRAPH', type: 'paper' }]
        },
        {
          id: 'lesson-hiz-culling',
          slug: 'hiz-occlusion-culling',
          title: 'Two-Pass Hi-Z Occlusion Culling',
          order: 2,
          estimatedMinutes: 30,
          difficulty: 'advanced',
          tags: ['GPU-Driven', 'Optimization', 'Vulkan'],
          summary: 'Build a hierarchical depth pyramid to reject occluded geometry on the GPU.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Two-Pass Hi-Z Occlusion Culling',
            'Testing bounding boxes against a min/max depth mip pyramid lets the GPU discard hidden buildings and foliage with zero CPU readback.',
            [
              'Downsample depth buffers with single-pass compute (`SPD`).',
              'Project meshlet spheres onto screen rects and sample the matching mip.',
              'Re-test newly visible occludees in a second indirect pass.'
            ],
            'bool occluded = max_depth_sample < min_box_depth;'
          ),
          resources: [{ label: 'GPU Pro 5 - Hi-Z Map Based Occlusion Culling', type: 'reference' }]
        },
        {
          id: 'lesson-virtual-geometry-dags',
          slug: 'virtualized-geometry-dags',
          title: 'Cluster DAGs & Virtualized Geometry',
          order: 3,
          estimatedMinutes: 30,
          difficulty: 'advanced',
          tags: ['Mesh Shaders', 'GPU-Driven'],
          summary: 'Select crack-free triangle clusters dynamically based on projected pixel error.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Cluster DAGs & Virtualized Geometry',
            'By grouping meshlets into a hierarchical **Cluster DAG**, the GPU selects seamless LOD cuts down to sub-pixel triangles.',
            [
              'Lock boundary edges during hierarchical simplification to prevent cracks.',
              'Evaluate screen-space error thresholds per cluster group.',
              'Stream resident cluster pages asynchronously.'
            ],
            'bool use_cluster = parent_error > pixel_threshold && cluster_error <= pixel_threshold;'
          ),
          resources: [{ label: 'A Deep Dive into Nanite Virtualized Geometry', type: 'paper' }]
        }
      ]
    },
    {
      id: 'mod-ray-tracing-splatting',
      slug: 'real-time-ray-tracing-and-splatting',
      trackSlug: 'advanced-gpu-techniques',
      code: 'MOD-02',
      title: 'Ray Tracing & 3D Gaussian Splatting',
      description: 'BLAS/TLAS acceleration structures, ReSTIR lighting, and tile-based Gaussian splat rasterization.',
      difficulty: 'advanced',
      tags: ['Ray Tracing', 'Gaussian Splatting', 'Vulkan'],
      estimatedMinutes: 90,
      lessons: [
        {
          id: 'lesson-blas-tlas',
          slug: 'bvh-blas-and-tlas',
          title: 'Hardware Ray Tracing: BLAS & TLAS',
          order: 1,
          estimatedMinutes: 30,
          difficulty: 'advanced',
          tags: ['Ray Tracing', 'Vulkan'],
          summary: 'Build two-level BVH acceleration structures and cast inline ray queries in shaders.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Hardware Ray Tracing: BLAS & TLAS',
            'Vulkan ray queries (`GL_EXT_ray_query`) bring hardware BVH traversal directly into compute and fragment passes for crisp shadows and reflections.',
            [
              'Build static **BLAS** geometry structures and compact them.',
              'Update per-frame **TLAS** instance transforms in compute/transfer queues.',
              'Trace inline shadow and reflection rays inside deferred lighting.'
            ],
            'rayQueryInitializeEXT(rq, tlas, gl_RayFlagsTerminateOnFirstHitEXT, 0xFF, origin, tmin, dir, tmax);'
          ),
          resources: [{ label: 'Ray Tracing Gems II - Ch. 16 Vulkan Ray Query', type: 'reference' }]
        },
        {
          id: 'lesson-restir-di',
          slug: 'restir-many-light-sampling',
          title: 'Reservoir Sampling & ReSTIR Direct Lighting',
          order: 2,
          estimatedMinutes: 30,
          difficulty: 'advanced',
          tags: ['Ray Tracing', 'Lighting'],
          summary:
            'Reuse spatiotemporal light samples across neighbors to render thousands of dynamic lights at 1 SPP.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Reservoir Sampling & ReSTIR Direct Lighting',
            'Evaluating thousands of emissive triangles per pixel is intractable. Weighted Reservoir Sampling (WRS) and spatiotemporal reuse converge with tiny sample budgets.',
            [
              'Implement weighted reservoir updates with `M` candidate light samples.',
              'Validate temporal reprojection using normal and depth rejection.',
              'Combine spatial neighbor reservoirs while compensating for bias.'
            ],
            'reservoir.update(candidate_light, weight, rng.next_float());'
          ),
          resources: [{ label: 'Spatiotemporal Reservoir Resampling (ReSTIR) - SIGGRAPH', type: 'paper' }]
        },
        {
          id: 'lesson-gaussian-splatting',
          slug: '3d-gaussian-splatting',
          title: '3D Gaussian Splatting Compute Rasterizer',
          order: 3,
          estimatedMinutes: 30,
          difficulty: 'advanced',
          tags: ['Gaussian Splatting', 'Vulkan', 'Shaders'],
          summary: 'Project 3D anisotropic Gaussians, radix-sort by depth, and alpha-blend in compute tiles.',
          status: 'available',
          resume: buildPlaceholderResume(
            '3D Gaussian Splatting Compute Rasterizer',
            '3D Gaussian Splatting represents real-world captures as millions of oriented ellipsoids with spherical harmonics, rendered via GPU radix sort and 16x16 compute tiles.',
            [
              'Project 3D covariance matrices into 2D screen-space ellipses (`EWA` splatting).',
              'Assign splat keys to overlapped 16x16 tiles and sort `(tile_id, depth)`.',
              'Front-to-back alpha blend splats in shared memory with early transmittance exit.'
            ],
            'float alpha = min(0.99f, opacity * exp(-0.5f * dot(d, inv_cov * d)));'
          ),
          resources: [{ label: '3D Gaussian Splatting for Real-Time Radiance Field Rendering', type: 'paper' }]
        }
      ]
    }
  ]
};
