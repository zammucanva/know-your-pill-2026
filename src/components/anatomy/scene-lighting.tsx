"use client";

import * as React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Studio lighting for the anatomy scene.
 *
 * A small procedural room (three's RoomEnvironment, no download) is turned into an image-based light once
 * and used as the scene's environment, so wet, curved surfaces pick up soft highlights and shaded sides
 * keep some colour instead of going flat. Three directional lights shape the form: a key from the upper
 * front-left, a cool fill from behind-right and a rim from behind. Nothing here adds a render pass or a
 * draw call; the environment map is built once and disposed on unmount.
 */

/** How strongly the environment lights the model, relative to the direct lights. */
const ENVIRONMENT_INTENSITY = 0.4;

export function SceneLighting() {
  const get = useThree((s) => s.get);

  React.useEffect(() => {
    const { gl, scene, invalidate } = get();
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = ENVIRONMENT_INTENSITY;
    invalidate();
    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [get]);

  return (
    <>
      {/* The environment does most of the soft fill; the direct lights model the shape. */}
      <ambientLight intensity={0.18} />
      <hemisphereLight args={["#ffffff", "#9aa3ad", 0.28]} />
      <directionalLight position={[-2.5, 4, 4]} intensity={0.95} color="#fff6ee" />
      <directionalLight position={[3, 1.5, -2]} intensity={0.35} color="#dbe8ff" />
      <directionalLight position={[0, 3, -4]} intensity={0.25} color="#ffffff" />
    </>
  );
}
