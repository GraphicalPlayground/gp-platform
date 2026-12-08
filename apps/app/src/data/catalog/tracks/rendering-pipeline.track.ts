// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import type { TrackData } from '../types';
import { buildPlaceholderResume } from './helpers';

export const RENDERING_PIPELINE_TRACK: TrackData = {
  id: 'track-rendering-pipeline',
  slug: 'real-time-rendering-pipeline',
  code: 'TRK-02',
  title: 'Real-Time Rendering Pipeline',
  subtitle: 'From software rasterization to Vulkan pipelines and PBR shading',
  description:
    'See every stage of the GPU pipeline visually before writing GLSL shaders, descriptor sets, and physically based materials.',
  difficulty: 'beginner',
  tags: ['Pipeline', 'Vulkan', 'Shaders', 'PBR'],
  modules: [
    {
      id: 'mod-rasterization-fundamentals',
      slug: 'rasterization-fundamentals',
      trackSlug: 'real-time-rendering-pipeline',
      code: 'MOD-01',
      title: 'Rasterization & Interpolation',
      description: 'Edge functions, barycentric weights, and perspective-correct attribute interpolation.',
      difficulty: 'beginner',
      tags: ['Pipeline', 'Rasterization', 'Math'],
      estimatedMinutes: 75,
      lessons: [
        {
          id: 'lesson-edge-functions',
          slug: 'triangle-edge-functions',
          title: 'Triangle Edge Functions & Coverage',
          order: 1,
          estimatedMinutes: 25,
          difficulty: 'beginner',
          tags: ['Pipeline', 'Rasterization'],
          summary: 'Test pixel centers against oriented triangle edges and apply top-left fill rules.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Triangle Edge Functions & Coverage',
            'Before hardware rasterizers, understanding the 2D edge function reveals how GPUs test 2x2 pixel quads in parallel.',
            [
              'Compute signed triangle area using the 2D cross product.',
              'Apply **top-left tie-breaking** so shared mesh edges never double-shade.',
              'Step edge functions incrementally across screen tiles.'
            ],
            'float w0 = edge_function(v1, v2, sample_pos);'
          ),
          resources: [{ label: 'A Parallel Algorithm for Polygon Rasterization (Pineda)', type: 'paper' }]
        },
        {
          id: 'lesson-barycentrics',
          slug: 'barycentric-interpolation',
          title: 'Barycentric Coordinates & Perspective Correction',
          order: 2,
          estimatedMinutes: 25,
          difficulty: 'beginner',
          tags: ['Pipeline', 'Rasterization', 'Shaders'],
          summary: 'Avoid affine texture warping by dividing attributes by clip-space W before interpolating.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Barycentric Coordinates & Perspective Correction',
            'Interpolating UV coordinates linearly in screen space bends straight lines on angled surfaces. Dividing by `w` restores true 3D perspective.',
            [
              'Normalize edge weights `(lambda0, lambda1, lambda2)` to sum to `1.0`.',
              'Interpolate `attr / w` and `1 / w` across triangle interiors.',
              'Observe how fragment derivatives `dFdx` / `dFdy` rely on 2x2 quads.'
            ],
            'float inv_w = l0 * inv_w0 + l1 * inv_w1 + l2 * inv_w2;\nvec2 uv = (l0 * uv0 * inv_w0 + l1 * uv1 * inv_w1 + l2 * uv2 * inv_w2) / inv_w;'
          ),
          resources: [{ label: 'Real-Time Rendering, 4th Ed. - Ch. 2 Pipeline', type: 'reference' }]
        },
        {
          id: 'lesson-depth-testing',
          slug: 'depth-buffer-and-early-z',
          title: 'Depth Buffers, Z-Fighting & Early-Z',
          order: 3,
          estimatedMinutes: 25,
          difficulty: 'beginner',
          tags: ['Pipeline', 'Vulkan', 'Optimization'],
          summary: 'Configure depth attachments and avoid disabling hardware Early-Z rejection.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Depth Buffers, Z-Fighting & Early-Z',
            'Sorting opaque draws front-to-back lets the GPU discard occluded fragments before the fragment shader even executes.',
            [
              'Diagnose and eliminate coplanar **Z-fighting** artifacts.',
              'Learn which shader features (`discard`, `gl_FragDepth`) disable Early-Z.',
              'Run a depth pre-pass to reduce overdraw on complex scenes.'
            ],
            'VkPipelineDepthStencilStateCreateInfo depth_state{ .depthTestEnable = VK_TRUE, .depthWriteEnable = VK_TRUE };'
          ),
          resources: [{ label: 'Vulkan Specification - Early Fragment Tests', type: 'doc' }]
        }
      ]
    },
    {
      id: 'mod-vulkan-core',
      slug: 'vulkan-core-and-shaders',
      trackSlug: 'real-time-rendering-pipeline',
      code: 'MOD-02',
      title: 'Vulkan Core & SPIR-V Shaders',
      description: 'Command buffers, dynamic rendering, descriptor indexing, and shader compilation.',
      difficulty: 'intermediate',
      tags: ['Vulkan', 'Shaders', 'SPIR-V', 'C++23'],
      estimatedMinutes: 90,
      lessons: [
        {
          id: 'lesson-vk-dynamic-rendering',
          slug: 'vulkan-dynamic-rendering',
          title: 'Swapchains, Frames in Flight & Dynamic Rendering',
          order: 1,
          estimatedMinutes: 30,
          difficulty: 'intermediate',
          tags: ['Vulkan', 'C++23'],
          summary: 'Eliminate boilerplate render passes with Vulkan 1.3 dynamic rendering and double-buffered sync.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Swapchains, Frames in Flight & Dynamic Rendering',
            'Modern Vulkan 1.3 replaces rigid `VkRenderPass` objects with lightweight `vkCmdBeginRendering` blocks and explicit pipeline barriers.',
            [
              'Manage per-frame command pools, semaphores, and fences.',
              'Transition swapchain images cleanly using `VK_KHR_synchronization2`.',
              'Handle window resize and `VK_ERROR_OUT_OF_DATE_KHR` gracefully.'
            ],
            'vkCmdBeginRendering(cmd, &rendering_info);'
          ),
          resources: [
            { label: 'Vulkan 1.3 Dynamic Rendering Guide', type: 'doc', url: 'https://docs.graphical-playground.com' }
          ]
        },
        {
          id: 'lesson-bindless-descriptors',
          slug: 'bindless-descriptors-and-push-constants',
          title: 'Push Constants & Bindless Descriptors',
          order: 2,
          estimatedMinutes: 30,
          difficulty: 'intermediate',
          tags: ['Vulkan', 'Shaders', 'SPIR-V'],
          summary: 'Streamline GPU resource binding with descriptor indexing and buffer device addresses.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Push Constants & Bindless Descriptors',
            'Per-draw descriptor set rebinding bottlenecks CPU draw submission. Bindless texture tables and buffer pointers keep draw loops lean.',
            [
              'Pass per-draw indices via compact **push constants**.',
              'Index global texture arrays via `VK_EXT_descriptor_indexing`.',
              'Pass vertex/material buffers using `VkDeviceAddress`.'
            ],
            'layout(push_constant) uniform DrawPush {\n  uint instance_id;\n  uint material_id;\n} pc;'
          ),
          resources: [{ label: 'gp-engine / rhi / vulkan_descriptors.cpp', type: 'repo' }]
        },
        {
          id: 'lesson-spirv-reflection',
          slug: 'spirv-compilation-and-reflection',
          title: 'SPIR-V Compilation & Shader Reflection',
          order: 3,
          estimatedMinutes: 30,
          difficulty: 'intermediate',
          tags: ['SPIR-V', 'Shaders', 'Vulkan'],
          summary: 'Compile GLSL/Slang to SPIR-V and reflect bindings automatically into C++ pipeline layouts.',
          status: 'available',
          resume: buildPlaceholderResume(
            'SPIR-V Compilation & Shader Reflection',
            'Keeping C++ pipeline layouts synchronized with shader bindings by hand invites subtle bugs. SPIR-V reflection automates layout validation.',
            [
              'Inspect SPIR-V bytecode sections and decoration opcodes.',
              'Extract descriptor set layouts and push constant ranges at load time.',
              'Hot-reload modified shaders inside the live viewport.'
            ],
            'auto layout = reflect_spirv_layout(vert_spv, frag_spv);'
          ),
          resources: [{ label: 'SPIR-V Specification - Khronos Group', type: 'doc' }]
        }
      ]
    },
    {
      id: 'mod-pbr-materials',
      slug: 'pbr-materials-and-lighting',
      trackSlug: 'real-time-rendering-pipeline',
      code: 'MOD-03',
      title: 'Physically Based Rendering & IBL',
      description: 'Cook-Torrance microfacet BRDFs, metallic-roughness workflows, and split-sum IBL.',
      difficulty: 'intermediate',
      tags: ['PBR', 'Lighting', 'Shaders', 'GLSL'],
      estimatedMinutes: 85,
      lessons: [
        {
          id: 'lesson-cook-torrance',
          slug: 'cook-torrance-brdf',
          title: 'Microfacet Theory & Cook-Torrance BRDF',
          order: 1,
          estimatedMinutes: 30,
          difficulty: 'intermediate',
          tags: ['PBR', 'Lighting', 'GLSL'],
          summary: 'Combine GGX normal distribution, Smith geometry shadowing, and Schlick Fresnel.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Microfacet Theory & Cook-Torrance BRDF',
            'Physically based shading conserves energy across rough plastics and polished metals using the `D`, `G`, and `F` microfacet terms.',
            [
              'Implement **GGX / Trowbridge-Reitz** normal distribution.',
              'Compute Schlick Fresnel reflectance using `F0` from metallic workflow.',
              'Balance diffuse Lambertian and specular lobes for energy conservation.'
            ],
            'vec3 spec = (D * G * F) / max(4.0 * ndotv * ndotl, 0.0001);'
          ),
          resources: [{ label: 'Physically Based Rendering (PBRT) - Reflection Models', type: 'reference' }]
        },
        {
          id: 'lesson-split-sum-ibl',
          slug: 'image-based-lighting',
          title: 'Image-Based Lighting & Split-Sum Approximation',
          order: 2,
          estimatedMinutes: 30,
          difficulty: 'intermediate',
          tags: ['PBR', 'Lighting', 'Vulkan'],
          summary: 'Pre-filter environment cubemaps and sample the BRDF LUT for realistic ambient reflections.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Image-Based Lighting & Split-Sum Approximation',
            'Analytical point lights alone look sterile. Environment cubemaps provide rich indirect diffuse irradiance and glossy reflections.',
            [
              'Convolve an HDR equirectangular sky into a diffuse irradiance cubemap.',
              'Pre-filter specular mip levels by roughness using importance sampling.',
              'Integrate the 2D `(NdotV, roughness)` BRDF lookup texture.'
            ],
            'vec3 prefiltered = textureLod(uPrefilteredEnv, R, roughness * MAX_REFLECTION_LOD).rgb;'
          ),
          resources: [{ label: 'Real Shading in Unreal Engine 4 - Brian Karis', type: 'paper' }]
        },
        {
          id: 'lesson-tone-mapping',
          slug: 'hdr-and-tone-mapping',
          title: 'HDR Framebuffers, AgX & Tone Mapping',
          order: 3,
          estimatedMinutes: 25,
          difficulty: 'beginner',
          tags: ['PBR', 'Post-Processing', 'Shaders'],
          summary: 'Render in linear HDR color space and compress bright highlights cleanly for sRGB displays.',
          status: 'available',
          resume: buildPlaceholderResume(
            'HDR Framebuffers, AgX & Tone Mapping',
            'Physical light intensities easily exceed `1.0`. Rendering into `RGBA16F` and applying modern tone mapping prevents harsh channel clipping.',
            [
              'Separate **linear working space** from display sRGB transfer encoding.',
              'Compare Reinhard, ACES Filmic, and AgX highlight roll-off.',
              'Measure luminance histograms for auto-exposure.'
            ],
            'vec3 ldr = agx_tonemap(hdr_color * exposure);'
          ),
          resources: [{ label: 'GPU Zen - Post-Processing & Color Grading', type: 'reference' }]
        }
      ]
    }
  ]
};
