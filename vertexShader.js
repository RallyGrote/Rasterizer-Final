vertexShader = `
uniform mat4 uModelViewMatrix;
uniform mat4 uProjectionMatrix;
uniform float uTime;

attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;

varying vec3 vPosition;
varying vec3 vColor;
varying float vTime;
varying float vLighting;

void main() {
  gl_Position =  uProjectionMatrix * uModelViewMatrix * vec4(aPosition, 1.0);
  vPosition = aPosition;
  vColor = aColor;
  vTime = uTime;
}
`