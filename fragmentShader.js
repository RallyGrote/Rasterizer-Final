fragmentShader = `
precision highp float;

varying vec3 vPosition;
varying vec3 vColor;
varying float vTime;
varying float vLighting;

void main() {
  vec3 color = vColor;
  color.x = color.x * (0.5 + 0.5 * sin(vTime + vPosition.x * 300.0));
  color.y = color.y * (0.5 + 0.5 * cos((vTime * 10.0) + (vPosition.y * 30.0)));
  color.z = color.z * (0.5 + 0.5 * sin(vTime + vPosition.z * 30.0));

  gl_FragColor = vec4(color, 1.);
}
`;