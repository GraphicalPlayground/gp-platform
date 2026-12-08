// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import coordinateSpacesLesson from '../lessons/coordinate-spaces.json';
import dotAndCrossProductsLesson from '../lessons/dot-and-cross-products.json';
import vectorsAndBasisLesson from '../lessons/vectors-and-basis.json';
import { parseLessonJson } from '../schema';
import type { LessonJson, TrackData } from '../types';
import { buildPlaceholderResume } from './helpers';

const vectorsModuleLessons: readonly LessonJson[] = [
  parseLessonJson(vectorsAndBasisLesson),
  parseLessonJson(dotAndCrossProductsLesson),
  parseLessonJson(coordinateSpacesLesson)
];

export const GRAPHICS_MATH_TRACK: TrackData = {
  id: 'track-math-foundations',
  slug: 'foundations-of-graphics-math',
  code: 'TRK-01',
  title: 'Foundations of Graphics Math',
  subtitle: 'Vectors, transforms, projections, and orientations from scratch',
  description:
    'Build the custom C++23 math library used across gp-engine so every transform, projection, and camera frame is crystal clear.',
  difficulty: 'beginner',
  tags: ['Math', 'Linear Algebra', 'C++23', 'Vectors'],
  modules: [
    {
      id: 'mod-vectors-spaces',
      slug: 'vectors-and-coordinate-spaces',
      trackSlug: 'foundations-of-graphics-math',
      code: 'MOD-01',
      title: 'Vectors & Coordinate Spaces',
      description: 'Directions, dot/cross products, and the full vertex space chain from model to clip space.',
      difficulty: 'beginner',
      tags: ['Math', 'Linear Algebra', 'Vectors', 'Vulkan'],
      estimatedMinutes: 75,
      lessons: vectorsModuleLessons
    },
    {
      id: 'mod-matrices-transforms',
      slug: 'matrices-and-transforms',
      trackSlug: 'foundations-of-graphics-math',
      code: 'MOD-02',
      title: 'Matrices & Homogeneous Transforms',
      description: 'Compose TRS transforms, understand column-major layouts, and invert normal matrices.',
      difficulty: 'beginner',
      tags: ['Math', 'Matrices', 'C++23'],
      estimatedMinutes: 70,
      lessons: [
        {
          id: 'lesson-affine-matrices',
          slug: 'affine-matrices',
          title: '4x4 Affine Matrices & Homogeneous Coordinates',
          order: 1,
          estimatedMinutes: 25,
          difficulty: 'beginner',
          tags: ['Math', 'Matrices', 'C++23'],
          summary: 'Why 3D engines pack translation, rotation, and scale into a 4x4 homogeneous matrix.',
          status: 'available',
          resume: buildPlaceholderResume(
            '4x4 Affine Matrices & Homogeneous Coordinates',
            'Using a fourth component `w` turns translation into matrix multiplication, letting the engine compose arbitrary hierarchies in a single `Mat4`.',
            [
              'Understand why `w = 1` represents points and `w = 0` represents directions.',
              'Inspect **column-major** storage matching SPIR-V and GLSL `mat4` conventions.',
              'Compose `Translation * Rotation * Scale` without gimbal surprises.'
            ],
            'constexpr Vec4 transform_point(const Mat4& m, Vec3 p) noexcept {\n  return m * Vec4{p.x, p.y, p.z, 1.0f};\n}'
          ),
          resources: [
            { label: 'Foundations of Game Engine Development, Vol. 1 - Ch. 2', type: 'reference' },
            { label: 'gp-engine / math / mat4.hpp', type: 'repo', url: 'https://github.com/GraphicalPlayground' }
          ]
        },
        {
          id: 'lesson-perspective-projection',
          slug: 'perspective-projection',
          title: 'Reverse-Z Perspective Projection',
          order: 2,
          estimatedMinutes: 25,
          difficulty: 'beginner',
          tags: ['Math', 'Matrices', 'Vulkan'],
          summary: 'Derive the view frustum and see why Vulkan engines map near to 1.0 and far to 0.0.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Reverse-Z Perspective Projection',
            'Standard `[0, 1]` depth buffers waste floating-point precision near the camera. Reversing depth aligns IEEE-754 exponent density with perspective division.',
            [
              'Map field-of-view and aspect ratio into a projection matrix.',
              'Compare forward-Z vs **Reverse-Z** depth precision across large worlds.',
              'Handle Vulkan inverted Y viewport coordinates cleanly.'
            ],
            'const Mat4 proj = Mat4::perspective_reverse_z(fov_y, aspect, near_plane);'
          ),
          resources: [{ label: 'Depth Precision Visualized - Nathan Reed', type: 'paper' }]
        },
        {
          id: 'lesson-normal-matrix',
          slug: 'normal-matrix',
          title: 'Transforming Normals & Inverse Transpose',
          order: 3,
          estimatedMinutes: 20,
          difficulty: 'beginner',
          tags: ['Math', 'Lighting', 'Shaders'],
          summary: 'Keep surface normals perpendicular under non-uniform scaling using the adjugate matrix.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Transforming Normals & Inverse Transpose',
            'When an entity scales non-uniformly, multiplying normals by the model matrix skews them away from the surface. The inverse-transpose preserves orthogonality.',
            [
              'Prove why `dot(n, t) = 0` breaks under shear or non-uniform scale.',
              'Compute the 3x3 **cofactor / adjugate** matrix on CPU before upload.',
              'Avoid full 4x4 inversion inside per-vertex shader stages.'
            ],
            'const Mat3 normal_mat = transpose(inverse(Mat3(model)));'
          ),
          resources: [{ label: 'Real-Time Rendering, 4th Ed. - Sec. 4.1.7', type: 'reference' }]
        }
      ]
    },
    {
      id: 'mod-quaternions-rotations',
      slug: 'quaternions-and-rotations',
      trackSlug: 'foundations-of-graphics-math',
      code: 'MOD-03',
      title: 'Quaternions & Camera Rigs',
      description: 'Eliminate gimbal lock, interpolate orientations via SLERP, and build orbital cameras.',
      difficulty: 'intermediate',
      tags: ['Math', 'Quaternions', 'Animation'],
      estimatedMinutes: 65,
      lessons: [
        {
          id: 'lesson-unit-quaternions',
          slug: 'unit-quaternions',
          title: 'Axis-Angle & Unit Quaternions',
          order: 1,
          estimatedMinutes: 25,
          difficulty: 'intermediate',
          tags: ['Math', 'Quaternions', 'C++23'],
          summary: 'Represent 3D rotations as compact 4-float unit hyperspheres without gimbal lock.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Axis-Angle & Unit Quaternions',
            'Euler angles are intuitive for inspectors but fail during interpolation and composition. Unit quaternions encode a rotation axis and half-angle smoothly.',
            [
              'Convert axis-angle pairs `(axis, radians)` into `(x, y, z, w)` quaternions.',
              'Rotate vectors directly via quaternion sandwich multiplication.',
              'Renormalize accumulated rotations to prevent floating-point drift.'
            ],
            'Quat q = Quat::from_axis_angle(Vec3::up(), angle_rad);'
          ),
          resources: [{ label: '3D Math Primer for Graphics - Quaternions', type: 'reference' }]
        },
        {
          id: 'lesson-slerp-nlerp',
          slug: 'slerp-and-nlerp',
          title: 'SLERP vs NLERP Interpolation',
          order: 2,
          estimatedMinutes: 20,
          difficulty: 'intermediate',
          tags: ['Math', 'Quaternions', 'Animation'],
          summary: 'Choose between constant angular velocity SLERP and fast shortest-arc NLERP.',
          status: 'available',
          resume: buildPlaceholderResume(
            'SLERP vs NLERP Interpolation',
            'Skeletal animation and camera blends interpolate thousands of rotations per frame. Knowing when NLERP suffices saves trigonometric cycles.',
            [
              'Ensure **shortest-path** blending by flipping negated double-cover signs.',
              'Compare angular speed error between `slerp` and `nlerp`.',
              'Blend keyframe tracks inside an animation pose buffer.'
            ],
            'const Quat blended = Quat::slerp_shortest(a, b, alpha);'
          ),
          resources: [{ label: 'Game Engine Architecture - Ch. 12 Animation', type: 'reference' }]
        },
        {
          id: 'lesson-camera-rig',
          slug: 'orbital-camera-rig',
          title: 'Building a View Matrix & Orbital Rig',
          order: 3,
          estimatedMinutes: 20,
          difficulty: 'beginner',
          tags: ['Math', 'Camera', 'C++23'],
          summary: 'Combine quaternions and look-at orthonormal frames into a responsive viewport camera.',
          status: 'available',
          resume: buildPlaceholderResume(
            'Building a View Matrix & Orbital Rig',
            'A viewport camera is an inverted rigid transform. Building it cleanly lets learners inspect every scene from any angle.',
            [
              'Construct a right-handed `look_at` view matrix from eye, target, and up.',
              'Support smooth orbit, pan, and zoom interactions.',
              'Extract frustum planes directly from the combined `view_proj` matrix.'
            ],
            'const Mat4 view = Mat4::look_at(eye, target, Vec3::up());'
          ),
          resources: [
            { label: 'gp-engine / scene / camera.hpp', type: 'repo', url: 'https://github.com/GraphicalPlayground' }
          ]
        }
      ]
    }
  ]
};
