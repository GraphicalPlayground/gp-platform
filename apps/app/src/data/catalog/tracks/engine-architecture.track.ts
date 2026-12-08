// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import type { TrackData } from '../types';
import { buildPlaceholderResume } from './helpers';

export const ENGINE_ARCHITECTURE_TRACK: TrackData = {
  id: 'track-engine-architecture',
  slug: 'engine-architecture',
  code: 'TRK-03',
  title: 'Engine Architecture & Subsystems',
  subtitle: 'Memory allocators, ECS data layouts, and frame render graphs',
  description:
    'Study how gp-engine organizes allocators, entity storage, and multi-backend RHI passes so subsystems remain modular and fast.',
  difficulty: 'intermediate',
  tags: ['Engine Architecture', 'C++23', 'Memory', 'Render Graph'],
  modules: [
    {
      id: 'mod-memory-ecs',
      slug: 'memory-allocators-and-ecs',
      trackSlug: 'engine-architecture',
      code: 'MOD-01',
      title: 'Custom Allocators & Cache-Friendly ECS',
      description: 'Linear frame arenas, pool allocators, and archetype/sparse-set entity layouts.',
      difficulty: 'intermediate',
      tags: ['Engine Architecture', 'Memory', 'C++23'],
      estimatedMinutes: 80,
      lessons: [
        {
          id: 'lesson-arena-allocators',
          slug: 'frame-and-pool-allocators',
          title: 'Linear Frame Arenas & Pool Allocators',
          order: 1,
          estimatedMinutes: 25,
          difficulty: 'intermediate',
          tags: ['Engine Architecture', 'Memory', 'C++23'],
          summary: 'Eliminate per-frame heap fragmentation with O(1) bump arenas and fixed-block pools.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Linear Frame Arenas & Pool Allocators',
            'Calling `new` inside a 120 FPS render loop stalls threads on global allocator locks. Frame arenas reset thousands of temporary allocations in one pointer write.',
            [
              'Implement an aligned **bump-pointer arena** with `reset()` at frame end.',
              'Build a free-list pool allocator for fixed-size engine handles.',
              'Track memory budgets per subsystem in real time.'
            ],
            'void* alloc(std::size_t bytes, std::size_t align) noexcept;'
          ),
          resources: [{ label: 'Game Engine Architecture - Ch. 6 Memory Systems', type: 'reference' }]
        },
        {
          id: 'lesson-sparse-set-ecs',
          slug: 'sparse-set-ecs-design',
          title: 'Data-Oriented ECS & Sparse Sets',
          order: 2,
          estimatedMinutes: 30,
          difficulty: 'intermediate',
          tags: ['Engine Architecture', 'C++23', 'Optimization'],
          summary: 'Pack components contiguously in memory so transform and culling loops maximize cache hits.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Data-Oriented ECS & Sparse Sets',
            'Pointer-chasing scene trees waste CPU cache lines. Storing dense component arrays indexed by sparse entity handles keeps frame updates linear.',
            [
              'Separate entity IDs (`generation + index`) from component storage.',
              'Iterate dense arrays with C++23 ranges and zero virtual dispatch.',
              'Synchronize dirty transforms to GPU storage buffers.'
            ],
            'for (auto [entity, xf, mesh] : registry.view<Transform, MeshRef>()) { /* ... */ }'
          ),
          resources: [{ label: 'Game Programming Patterns - Data Locality', type: 'reference' }]
        },
        {
          id: 'lesson-job-system',
          slug: 'fiber-and-task-job-system',
          title: 'Multi-Threaded Frame Job Graph',
          order: 3,
          estimatedMinutes: 25,
          difficulty: 'intermediate',
          tags: ['Engine Architecture', 'C++23'],
          summary: 'Spread culling, animation, and command recording cleanly across worker threads.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Multi-Threaded Frame Job Graph',
            'Modern engines saturate all CPU cores by breaking each frame into a dependency DAG of small tasks feeding parallel command buffers.',
            [
              'Design a lock-free work-stealing deque for engine worker threads.',
              'Record secondary Vulkan command buffers per thread safely.',
              'Profile frame bubbles and critical-path dependencies.'
            ],
            'JobHandle cull_job = jobs.dispatch(mesh_batches, &cull_batch);'
          ),
          resources: [{ label: 'gp-engine / core / job_system.hpp', type: 'repo' }]
        }
      ]
    },
    {
      id: 'mod-render-graphs',
      slug: 'render-graphs-and-rhi',
      trackSlug: 'engine-architecture',
      code: 'MOD-02',
      title: 'Render Graphs & RHI Abstraction',
      description: 'Declarative pass graphs, automatic barrier insertion, and transient resource aliasing.',
      difficulty: 'advanced',
      tags: ['Render Graph', 'Vulkan', 'Engine Architecture'],
      estimatedMinutes: 85,
      lessons: [
        {
          id: 'lesson-pass-dag',
          slug: 'declarative-pass-dag',
          title: 'Declarative Frame Graph Passes',
          order: 1,
          estimatedMinutes: 30,
          difficulty: 'advanced',
          tags: ['Render Graph', 'Engine Architecture'],
          summary: 'Declare render pass inputs and outputs so the engine culls unused passes automatically.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Declarative Frame Graph Passes',
            'As shadow maps, SSAO, bloom, and UI passes multiply, hand-coded barriers break easily. A render graph compiles frame dependencies automatically.',
            [
              'Register virtual texture/buffer handles per pass setup callback.',
              'Run dead-pass elimination from the backbuffer root.',
              'Export a visual Mermaid/SVG pass timeline for debugging.'
            ],
            'graph.add_pass("GBuffer", [&](PassBuilder& b) { depth = b.write_depth(depth_desc); });'
          ),
          resources: [{ label: 'FrameGraph: Extensible Rendering Architecture in Frostbite', type: 'paper' }]
        },
        {
          id: 'lesson-auto-barriers',
          slug: 'automatic-barriers-and-aliasing',
          title: 'Automatic Barriers & Memory Aliasing',
          order: 2,
          estimatedMinutes: 30,
          difficulty: 'advanced',
          tags: ['Render Graph', 'Vulkan', 'Memory'],
          summary: 'Emit minimal `VkImageMemoryBarrier2` transitions and reuse VRAM across disjoint pass lifetimes.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Automatic Barriers & Memory Aliasing',
            'Once pass lifetimes are known, the graph knows the exact first and last pass using every transient attachment, enabling VRAM aliasing.',
            [
              'Track resource usage state (`ReadOnly`, `ColorWrite`, `ComputeWrite`).',
              'Batch pipeline barriers at pass boundaries.',
              'Alias non-overlapping render targets onto a single `VmaAllocation`.'
            ],
            'compiler.insert_barriers(compiled_passes);'
          ),
          resources: [{ label: 'GPU Zen 2 - Frame Graph Resource Aliasing', type: 'reference' }]
        },
        {
          id: 'lesson-rhi-backends',
          slug: 'cross-platform-rhi-abstraction',
          title: 'Cross-Platform RHI Layers (VK / DX12 / Metal)',
          order: 3,
          estimatedMinutes: 25,
          difficulty: 'intermediate',
          tags: ['Engine Architecture', 'Vulkan', 'C++23'],
          summary: 'Abstract command lists, swapchains, and pipelines across desktop and console backends.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Cross-Platform RHI Layers (VK / DX12 / Metal)',
            'Learn how `gp-engine` isolates backend-specific APIs behind thin, zero-overhead C++23 interfaces without losing modern explicit control.',
            [
              'Compare Vulkan, DirectX 12, and Metal synchronization primitives.',
              'Design opaque handle tables instead of heavy heap-allocated wrappers.',
              'Keep shader authoring unified with SPIR-V cross-compilation.'
            ],
            'rhi::CommandBuffer& cmd = device.begin_frame();'
          ),
          resources: [{ label: 'gp-engine / rhi / device.hpp', type: 'repo' }]
        }
      ]
    }
  ]
};
