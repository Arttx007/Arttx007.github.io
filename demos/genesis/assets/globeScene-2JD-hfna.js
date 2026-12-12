import{$ as e,A as t,At as n,B as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,G as d,H as f,I as p,J as m,K as h,L as g,M as _,N as v,O as y,Ot as b,P as x,Q as S,R as C,S as w,St as T,T as E,Tt as D,U as O,V as k,W as A,X as j,Y as M,Z as N,_ as ee,_t as P,a as F,at as te,b as ne,bt as re,c as I,ct as ie,d as ae,dt as L,et as oe,f as se,ft as ce,g as le,gt as ue,h as R,ht as z,i as de,it as fe,j as pe,jt as me,k as he,kt as B,l as ge,lt as _e,m as ve,mt as V,n as ye,nt as be,o as xe,ot as Se,p as Ce,pt as we,q as Te,r as Ee,rt as De,s as Oe,st as ke,t as Ae,tt as je,u as Me,ut as Ne,v as H,vt as Pe,w as Fe,wt as Ie,x as Le,xt as Re,y as ze,yt as Be,z as Ve}from"./build-PzXgR1Gj.js";import{n as He}from"./index-D4KUjP0T.js";import{C as Ue,D as We,E as Ge,F as Ke,I as qe,L as Je,M as Ye,N as Xe,O as Ze,P as Qe,R as $e,S as et,T as tt,_ as nt,a as U,b as rt,c as it,d as at,f as ot,g as st,h as ct,i as lt,l as ut,m as dt,n as ft,o as pt,p as mt,r as ht,s as gt,t as _t,u as vt,v as yt,w as bt,x as xt,y as St}from"./defaults-CghTPwId.js";var Ct=`./images/scene/water_normals.webp`,wt=`./models/earth_continents.glb`,Tt=1.8;function Et(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Dt(e){let t=new Map,n=new Map,r=e.clone();return Ot(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Ot(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Ot(e.children[r],t.children[r],n)}var kt=class extends k{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Pt(e)}),this.register(function(e){return new Ft(e)}),this.register(function(e){return new Wt(e)}),this.register(function(e){return new Gt(e)}),this.register(function(e){return new Kt(e)}),this.register(function(e){return new Lt(e)}),this.register(function(e){return new Rt(e)}),this.register(function(e){return new zt(e)}),this.register(function(e){return new Bt(e)}),this.register(function(e){return new Nt(e)}),this.register(function(e){return new Vt(e)}),this.register(function(e){return new It(e)}),this.register(function(e){return new Ut(e)}),this.register(function(e){return new Ht(e)}),this.register(function(e){return new jt(e)}),this.register(function(e){return new qt(e,G.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new qt(e,G.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Jt(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=f.extractUrlBase(e);a=f.resolveURL(t,this.path)}else a=f.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new w(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Yt){try{a[G.KHR_BINARY_GLTF]=new Zt(e)}catch(e){r&&r(e);return}i=JSON.parse(a[G.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new yn(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case G.KHR_MATERIALS_UNLIT:a[t]=new Mt;break;case G.KHR_DRACO_MESH_COMPRESSION:a[t]=new Qt(i,this.dracoLoader);break;case G.KHR_TEXTURE_TRANSFORM:a[t]=new $t;break;case G.KHR_MESH_QUANTIZATION:a[t]=new en;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function At(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function W(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var G={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},jt=class{constructor(e){this.parser=e,this.name=G.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,i=t.cache.get(n);if(i)return i;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],s,c=new H(0xffffff);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],r);let l=o.range===void 0?0:o.range;switch(o.type){case`directional`:s=new Le(c),s.target.position.set(0,0,-1),s.add(s.target);break;case`point`:s=new Se(c),s.distance=l;break;case`spot`:s=new Re(c),s.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle===void 0?0:o.spot.innerConeAngle,o.spot.outerConeAngle=o.spot.outerConeAngle===void 0?Math.PI/4:o.spot.outerConeAngle,s.angle=o.spot.outerConeAngle,s.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+o.type)}return s.position.set(0,0,0),Z(s,o),o.intensity!==void 0&&(s.intensity=o.intensity),s.name=t.createUniqueName(o.name||`light_`+e),i=Promise.resolve(s),t.cache.add(n,i),i}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Mt=class{constructor(){this.name=G.KHR_MATERIALS_UNLIT}getMaterialType(){return Te}extendParams(e,t,n){let i=[];e.color=new H(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let t=a.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],r),e.opacity=t[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,`map`,a.baseColorTexture,z))}return Promise.all(i)}},Nt=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Pt=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new s(e,e)}return Promise.all(r)}},Ft=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_DISPERSION}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},It=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Lt=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_SHEEN}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new H(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],r)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,z)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(i)}},Rt=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},zt=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_VOLUME}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new H().setRGB(a[0],a[1],a[2],r),Promise.all(i)}},Bt=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_IOR}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Vt=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_SPECULAR}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new H().setRGB(a[0],a[1],a[2],r),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,z)),Promise.all(i)}},Ht=class{constructor(e){this.parser=e,this.name=G.EXT_MATERIALS_BUMP}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Ut=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return W(this.parser,e,this.name)===null?null:m}extendMaterialParams(e,t){let n=W(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Wt=class{constructor(e){this.parser=e,this.name=G.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Gt=class{constructor(e){this.parser=e,this.name=G.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Kt=class{constructor(e){this.parser=e,this.name=G.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},qt=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Jt=class{constructor(e){this.name=G.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==q.TRIANGLES&&e.mode!==q.TRIANGLE_STRIP&&e.mode!==q.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],s={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(s[e]=t,s[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new d,n=new b,a=new Ne,l=new b(1,1,1),u=new o(e.geometry,e.material,r);for(let e=0;e<r;e++)s.TRANSLATION&&n.fromBufferAttribute(s.TRANSLATION,e),s.ROTATION&&a.fromBufferAttribute(s.ROTATION,e),s.SCALE&&l.fromBufferAttribute(s.SCALE,e),u.setMatrixAt(e,t.compose(n,a,l));for(let t in s)if(t===`_COLOR_0`){let e=s[t];u.instanceColor=new c(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,s[t]);je.prototype.copy.call(u,e),this.parser.assignFinalMaterial(u),i.push(u)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Yt=`glTF`,K=12,Xt={JSON:0x4e4f534a,BIN:5130562},Zt=class{constructor(e){this.name=G.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,K),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yt)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-K,i=new DataView(e,K),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Xt.JSON){let r=new Uint8Array(e,K+a,t);this.content=n.decode(r)}else if(r===Xt.BIN){let n=K+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Qt=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=G.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,s={},c={},l={};for(let e in o){let t=cn[e]||e.toLowerCase();s[t]=o[e]}for(let t in e.attributes){let r=cn[t]||t.toLowerCase();if(o[t]!==void 0){let i=n.accessors[e.attributes[t]];l[r]=J[i.componentType].name,c[r]=i.normalized===!0}}return t.getDependency(`bufferView`,a).then(function(e){return new Promise(function(t,n){i.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=c[t];r!==void 0&&(n.normalized=r)}t(e)},s,l,r,n)})})}},$t=class{constructor(){this.name=G.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},en=class{constructor(){this.name=G.KHR_MESH_QUANTIZATION}},tn=class extends t{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},nn=new Ne,rn=class extends tn{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return nn.fromArray(i).normalize().toArray(i),i}},q={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},J={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},an={9728:N,9729:g,9984:e,9985:Ve,9986:S,9987:C},on={33071:ee,33648:j,10497:V},sn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cn={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Y={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ln={CUBICSPLINE:void 0,LINEAR:_,STEP:pe},un={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function dn(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new M({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function X(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Z(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function fn(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function pn(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function mn(e){let t,n=e.extensions&&e.extensions[G.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+hn(n.attributes):e.indices+`:`+hn(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+hn(e.targets[n]);return t}function hn(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function gn(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function _n(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var vn=new d,yn=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new At,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,o=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,o=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&o<98?new a(this.options.manager):new E(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new w(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return X(i,a,r),Z(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[G.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(f.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=sn[r.type],t=J[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new R(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=sn[r.type],o=J[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new y(f,u/s),t.cache.add(n,c)),p=new he(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new R(f,a,d);if(r.sparse!==void 0){let t=sn.SCALAR,n=J[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new R(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=an[n.magFilter]||1006,t.minFilter=an[n.minFilter]||1008,t.wrapS=on[n.wrapS]||1e3,t.wrapT=on[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new T(e);t.needsUpdate=!0,n(t)}),t.load(f.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Z(e,a),e.userData.mimeType=a.mimeType||_n(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[G.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[G.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[G.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ie,O.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new x,O.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return M}loadMaterial(e){let t=this,n=this.json,i=this.extensions,a=n.materials[e],o,c={},l=a.extensions||{},u=[];if(l[G.KHR_MATERIALS_UNLIT]){let e=i[G.KHR_MATERIALS_UNLIT];o=e.getMaterialType(),u.push(e.extendParams(c,a,t))}else{let n=a.pbrMetallicRoughness||{};if(c.color=new H(1,1,1),c.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;c.color.setRGB(e[0],e[1],e[2],r),c.opacity=e[3]}n.baseColorTexture!==void 0&&u.push(t.assignTexture(c,`map`,n.baseColorTexture,z)),c.metalness=n.metallicFactor===void 0?1:n.metallicFactor,c.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(c,`metalnessMap`,n.metallicRoughnessTexture)),u.push(t.assignTexture(c,`roughnessMap`,n.metallicRoughnessTexture))),o=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,c)})))}a.doubleSided===!0&&(c.side=2);let d=a.alphaMode||un.OPAQUE;if(d===un.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,d===un.MASK&&(c.alphaTest=a.alphaCutoff===void 0?.5:a.alphaCutoff)),a.normalTexture!==void 0&&o!==Te&&(u.push(t.assignTexture(c,`normalMap`,a.normalTexture)),c.normalScale=new s(1,1),a.normalTexture.scale!==void 0)){let e=a.normalTexture.scale;c.normalScale.set(e,e)}if(a.occlusionTexture!==void 0&&o!==Te&&(u.push(t.assignTexture(c,`aoMap`,a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==Te){let e=a.emissiveFactor;c.emissive=new H().setRGB(e[0],e[1],e[2],r)}return a.emissiveTexture!==void 0&&o!==Te&&u.push(t.assignTexture(c,`emissiveMap`,a.emissiveTexture,z)),Promise.all(u).then(function(){let n=new o(c);return a.name&&(n.name=a.name),Z(n,a),t.associations.set(n,{materials:e}),a.extensions&&X(i,n,a),n})}createUniqueName(e){let t=_e.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[G.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return xn(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=mn(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[G.KHR_DRACO_MESH_COMPRESSION]?i(o):xn(new le,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],o=a.primitives,s=[];for(let e=0,t=o.length;e<t;e++){let t=o[e].material===void 0?dn(this.cache):this.getDependency(`material`,o[e].material);s.push(t)}return s.push(t.loadGeometries(o)),Promise.all(s).then(function(n){let s=n.slice(0,n.length-1),c=n[n.length-1],l=[];for(let n=0,i=c.length;n<i;n++){let i=c[n],d=o[n],f,m=s[n];if(d.mode===q.TRIANGLES||d.mode===q.TRIANGLE_STRIP||d.mode===q.TRIANGLE_FAN||d.mode===void 0)f=a.isSkinnedMesh===!0?new Be(i,m):new h(i,m),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),d.mode===q.TRIANGLE_STRIP?f.geometry=Et(f.geometry,1):d.mode===q.TRIANGLE_FAN&&(f.geometry=Et(f.geometry,2));else if(d.mode===q.LINES)f=new p(i,m);else if(d.mode===q.LINE_STRIP)f=new v(i,m);else if(d.mode===q.LINE_LOOP)f=new u(i,m);else if(d.mode===q.POINTS)f=new ke(i,m);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&pn(f,a),f.name=t.createUniqueName(a.name||`mesh_`+e),Z(f,a),d.extensions&&X(r,f,d),t.assignFinalMaterial(f),l.push(f)}for(let n=0,r=l.length;n<r;n++)t.associations.set(l[n],{meshes:e,primitives:n});if(l.length===1)return a.extensions&&X(r,l[0],a),l[0];let d=new i;a.extensions&&X(r,d,a),t.associations.set(d,{meshes:e});for(let e=0,t=l.length;e<t;e++)d.add(l[e]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new De(A.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new be(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Z(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new d;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Pe(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ae(i,void 0,l);return Z(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,vn)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new b().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],o=a.name?r.createUniqueName(a.name):``,s=[],c=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return c&&s.push(c),a.camera!==void 0&&s.push(r.getDependency(`camera`,a.camera).then(function(e){return r._getNodeRef(r.cameraCache,a.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){s.push(e)}),this.nodeCache[e]=Promise.all(s).then(function(t){let s;if(s=a.isBone===!0?new Ce:t.length>1?new i:t.length===1?t[0]:new je,s!==t[0])for(let e=0,n=t.length;e<n;e++)s.add(t[e]);if(a.name&&(s.userData.name=a.name,s.name=o),Z(s,a),a.extensions&&X(n,s,a),a.matrix!==void 0){let e=new d;e.fromArray(a.matrix),s.applyMatrix4(e)}else a.translation!==void 0&&s.position.fromArray(a.translation),a.rotation!==void 0&&s.quaternion.fromArray(a.rotation),a.scale!==void 0&&s.scale.fromArray(a.scale);if(!r.associations.has(s))r.associations.set(s,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let e=r.associations.get(s);r.associations.set(s,{...e})}return r.associations.get(s).nodes=e,s}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new i;n.name&&(a.name=r.createUniqueName(n.name)),Z(a,n),n.extensions&&X(t,a,n);let o=n.nodes||[],s=[];for(let e=0,t=o.length;e<t;e++)s.push(r.getDependency(`node`,o[e]));return Promise.all(s).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?a.add(n):a.add(Dt(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof O||e instanceof T)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(a),a})}_createAnimationTracks(e,t,r,i,a){let o=[],s=e.name?e.name:e.uuid,c=[];function l(e){e.morphTargetInfluences&&c.push(e.name?e.name:e.uuid)}Y[a.path]===Y.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(s);let u;switch(Y[a.path]){case Y.weights:u=oe;break;case Y.rotation:u=L;break;case Y.translation:case Y.scale:u=n;break;default:u=r.itemSize===1?oe:n}let d=i.interpolation===void 0?_:ln[i.interpolation],f=this._getArrayFromAccessor(r);for(let e=0,n=c.length;e<n;e++){let n=new u(c[e]+`.`+Y[a.path],t.array,f,d);i.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),o.push(n)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=gn(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof L?rn:tn)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bn(e,t,n){let r=t.attributes,i=new ve;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new b(t[0],t[1],t[2]),new b(a[0],a[1],a[2])),e.normalized){let t=gn(J[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new b,t=new b;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=gn(J[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new re;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function xn(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=cn[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return ze.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ze.workingColorSpace}" not supported.`),Z(e,t),bn(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:fn(e,t.targets,n)})}var Q=new D,Sn=new b,Cn=new s,wn=new s,Tn=new s,En=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute(`position`),this.normalAttribute=this.geometry.getAttribute(`normal`),this.colorAttribute=this.geometry.getAttribute(`color`),this.uvAttribute=this.geometry.getAttribute(`uv`),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,i=new Float32Array(r);for(let a=0;a<r;a++){let r=1,o=3*a,s=3*a+1,c=3*a+2;e&&(o=e.getX(o),s=e.getX(s),c=e.getX(c)),n&&(r=n.getX(o)+n.getX(s)+n.getX(c)),Q.a.fromBufferAttribute(t,o),Q.b.fromBufferAttribute(t,s),Q.c.fromBufferAttribute(t,c),r*=Q.getArea(),i[a]=r}let a=new Float32Array(r),o=0;for(let e=0;e<r;e++)o+=i[e],a[e]=o;return this.distribution=a,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let i=this._sampleFaceIndex();return this._sampleFace(i,e,t,n,r)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,n=0,r=t.length-1,i=-1;for(;n<=r;){let a=Math.ceil((n+r)/2);if(a===0||t[a-1]<=e&&t[a]>e){i=a;break}e<t[a]?r=a-1:n=a+1}return i}_sampleFace(e,t,n,r,i){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let s=this.indexAttribute,c=e*3,l=e*3+1,u=e*3+2;return s&&(c=s.getX(c),l=s.getX(l),u=s.getX(u)),Q.a.fromBufferAttribute(this.positionAttribute,c),Q.b.fromBufferAttribute(this.positionAttribute,l),Q.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(Q.a,a).addScaledVector(Q.b,o).addScaledVector(Q.c,1-(a+o)),n!==void 0&&(this.normalAttribute===void 0?Q.getNormal(n):(Q.a.fromBufferAttribute(this.normalAttribute,c),Q.b.fromBufferAttribute(this.normalAttribute,l),Q.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(Q.a,a).addScaledVector(Q.b,o).addScaledVector(Q.c,1-(a+o)).normalize())),r!==void 0&&this.colorAttribute!==void 0&&(Q.a.fromBufferAttribute(this.colorAttribute,c),Q.b.fromBufferAttribute(this.colorAttribute,l),Q.c.fromBufferAttribute(this.colorAttribute,u),Sn.set(0,0,0).addScaledVector(Q.a,a).addScaledVector(Q.b,o).addScaledVector(Q.c,1-(a+o)),r.r=Sn.x,r.g=Sn.y,r.b=Sn.z),i!==void 0&&this.uvAttribute!==void 0&&(Cn.fromBufferAttribute(this.uvAttribute,c),wn.fromBufferAttribute(this.uvAttribute,l),Tn.fromBufferAttribute(this.uvAttribute,u),i.set(0,0).addScaledVector(Cn,a).addScaledVector(wn,o).addScaledVector(Tn,1-(a+o))),this}};function Dn(e,t,n,r,i){let a=new ye(e,{frameBufferType:Fe});a.addPass(new de(t,n));let o=new Ae({intensity:_t,luminanceThreshold:et,luminanceSmoothing:qe,mipmapBlur:!0,radius:Xe}),s=new Oe({offset:bt,darkness:mt}),c=new F({mode:xe.ACES_FILMIC});return a.addPass(new Ee(n,o,s,c)),a.setSize(r,i),{composer:a,bloom:o,vignette:s,tonemap:c}}var On=class e extends h{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new H(8355711):new H(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,f=new fe,p=new b,m=new b,h=new b,g=new d,_=new b(0,0,-1),v=new B,y=new b,x=new b,S=new B,C=new d,w=new me(a,o,{samples:u,type:Fe}),T=new P({name:c.name===void 0?`unspecified`:c.name,uniforms:l.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=C,this.material=T,this.onBeforeRender=function(e,t,n){let i=this._getReflectionCamera(n);if(m.setFromMatrixPosition(r.matrixWorld),h.setFromMatrixPosition(n.matrixWorld),g.extractRotation(r.matrixWorld),p.set(0,0,1),p.applyMatrix4(g),y.subVectors(m,h),y.dot(p)>0&&this.forceUpdate===!1)return;y.reflect(p).negate(),y.add(m),g.extractRotation(n.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(h),x.subVectors(m,_),x.reflect(p).negate(),x.add(m),i.position.copy(y),i.up.set(0,1,0),i.up.applyMatrix4(g),i.up.reflect(p),i.lookAt(x),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(i.projectionMatrix),C.multiply(i.matrixWorldInverse),C.multiply(r.matrixWorld),f.setFromNormalAndCoplanarPoint(p,m),f.applyMatrix4(i.matrixWorldInverse),v.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(S.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],S.z=-n.far,S.w=1):(S.x=(Math.sign(v.x)+a.elements[8])/a.elements[0],S.y=(Math.sign(v.y)+a.elements[9])/a.elements[5],S.z=-1,S.w=(1+a.elements[10])/a.elements[14]),v.multiplyScalar(2/v.dot(S)),a.elements[2]=v.x,a.elements[6]=v.y,i.isOrthographicCamera?(a.elements[10]=v.z-s,a.elements[14]=v.w-1):(a.elements[10]=v.z+1-s,a.elements[14]=v.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(w),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),r.material.dispose()},this._getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};On.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var kn=class extends h{constructor(e,t={}){super(e),this.isWater=!0;let n=this,r=t.textureWidth===void 0?512:t.textureWidth,i=t.textureHeight===void 0?512:t.textureHeight,a=t.clipBias===void 0?0:t.clipBias,o=t.alpha===void 0?1:t.alpha,s=t.time===void 0?0:t.time,c=t.waterNormals===void 0?null:t.waterNormals,u=t.sunDirection===void 0?new b(.70707,.70707,0):t.sunDirection,f=new H(t.sunColor===void 0?0xffffff:t.sunColor),p=new H(t.waterColor===void 0?8355711:t.waterColor),m=t.eye===void 0?new b(0,0,0):t.eye,h=t.distortionScale===void 0?20:t.distortionScale,g=t.side===void 0?0:t.side,_=t.fog!==void 0&&t.fog,v=new fe,y=new b,x=new b,S=new b,C=new d,w=new b(0,0,-1),T=new B,E=new b,D=new b,O=new B,k=new d,A=new De,j=new me(r,i,{type:Fe}),M={name:`MirrorShader`,uniforms:l.merge([I.fog,I.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new d},sunColor:{value:new H(8355711)},sunDirection:{value:new b(.70707,.70707,0)},eye:{value:new b},waterColor:{value:new H(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},N=new P({name:M.name,uniforms:l.clone(M.uniforms),vertexShader:M.vertexShader,fragmentShader:M.fragmentShader,lights:!0,side:g,fog:_});N.uniforms.mirrorSampler.value=j.texture,N.uniforms.textureMatrix.value=k,N.uniforms.alpha.value=o,N.uniforms.time.value=s,N.uniforms.normalSampler.value=c,N.uniforms.sunColor.value=f,N.uniforms.waterColor.value=p,N.uniforms.sunDirection.value=u,N.uniforms.distortionScale.value=h,N.uniforms.eye.value=m,n.material=N,n.onBeforeRender=function(e,t,r){if(x.setFromMatrixPosition(n.matrixWorld),S.setFromMatrixPosition(r.matrixWorld),C.extractRotation(n.matrixWorld),y.set(0,0,1),y.applyMatrix4(C),E.subVectors(x,S),E.dot(y)>0)return;E.reflect(y).negate(),E.add(x),C.extractRotation(r.matrixWorld),w.set(0,0,-1),w.applyMatrix4(C),w.add(S),D.subVectors(x,w),D.reflect(y).negate(),D.add(x),A.position.copy(E),A.up.set(0,1,0),A.up.applyMatrix4(C),A.up.reflect(y),A.lookAt(D),A.far=r.far,A.updateMatrixWorld(),A.projectionMatrix.copy(r.projectionMatrix),k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(A.projectionMatrix),k.multiply(A.matrixWorldInverse),v.setFromNormalAndCoplanarPoint(y,x),v.applyMatrix4(A.matrixWorldInverse),T.set(v.normal.x,v.normal.y,v.normal.z,v.constant);let i=A.projectionMatrix;O.x=(Math.sign(T.x)+i.elements[8])/i.elements[0],O.y=(Math.sign(T.y)+i.elements[9])/i.elements[5],O.z=-1,O.w=(1+i.elements[10])/i.elements[14],T.multiplyScalar(2/T.dot(O)),i.elements[2]=T.x,i.elements[6]=T.y,i.elements[10]=T.z+1-a,i.elements[14]=T.w,m.setFromMatrixPosition(r.matrixWorld);let o=e.getRenderTarget(),s=e.xr.enabled,c=e.shadowMap.autoUpdate;n.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(j),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,A),n.visible=!0,e.xr.enabled=s,e.shadowMap.autoUpdate=c,e.setRenderTarget(o);let l=r.viewport;l!==void 0&&e.state.viewport(l)}}},An=0,jn=-8;function Mn(e,t){let n=new i;e.add(n);let r={mode:gt,posX:0,posY:yt,posZ:-2,rotX:0,rotY:0,rotZ:0,reflectorColor:vt,distortionScale:1,waterColor:it,sunColor:ft,size:dt,timeScale:ot},o=new a().load(Ct);o.wrapS=o.wrapT=V;let s=null,c=null,l=0,u={value:1};return{group:n,state:r,reflectionStrengthUniform:u,getReflector:()=>s,getWaterMesh:()=>c,initReflector:e=>{s=new On(new te(e,e),{color:new H(vt),textureWidth:512,textureHeight:512,clipBias:.003}),s.rotation.x=-Math.PI/2,s.renderOrder=1,s.visible=r.mode===`reflector`,n.add(s),c=new kn(new te(e,e),{textureWidth:512,textureHeight:512,waterNormals:o,sunDirection:t.position.clone().normalize(),sunColor:new H(r.sunColor),waterColor:new H(r.waterColor),distortionScale:r.distortionScale,fog:!1}),c.rotation.x=-Math.PI/2,c.renderOrder=1,c.visible=r.mode===`water`;let i=c.material;i.transparent=!0,i.uniforms.size.value=r.size,i.uniforms.uReflectionStrength=u,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`uniform float alpha;`,`uniform float alpha;
				uniform float uReflectionStrength;`).replace(`reflectionSample + specularLight, reflectance`,`( reflectionSample + specularLight ) * uReflectionStrength, reflectance`).replace(`gl_FragColor = vec4( outgoingLight, alpha );`,`float _fade = smoothstep(${jn.toFixed(1)}, ${An.toFixed(1)}, worldPosition.z);
           gl_FragColor = vec4(outgoingLight, alpha * _fade);`)},i.needsUpdate=!0,n.add(c)},setMode:e=>{r.mode=e,s&&(s.visible=e===`reflector`),c&&(c.visible=e===`water`)},setPosition:(e,t,i)=>{r.posX=e,r.posY=t,r.posZ=i,n.position.set(e,l+t,i)},setRotation:(e,t,i)=>{r.rotX=e,r.rotY=t,r.rotZ=i,n.rotation.set(e,t,i)},setGroupBaseY:e=>{l=e,n.position.set(r.posX,l+r.posY,r.posZ)},tickTime:e=>{c&&r.mode===`water`&&(c.material.uniforms.time.value+=e*r.timeScale)},dispose:()=>{var t,r;s?.geometry.dispose(),(t=s?.material)==null||t.dispose(),c?.geometry.dispose(),(r=c?.material)==null||r.dispose(),e.remove(n)}}}var Nn=`
  uniform float uTime;
  uniform float uWobbleAmp;
  uniform float uWobbleFreq;
  uniform float uWobbleSpeed;
  // Fine grain on the wobble's clamped outer surface — see the crest grain block in
  // main(). uCrestFreq is a multiplier on uWobbleFreq, not an absolute frequency.
  uniform float uCrestAmp;
  uniform float uCrestFreq;
  uniform float uSizeScale;
  uniform float uPixelRatio;
  uniform float uMorph;
  uniform float uPlaneHalf;
  uniform float uTexAspect;
  uniform float uStatueDotSize;
  // How strongly the depth map drives statue dot SIZE (a head-on depth cue: raised dots
  // bloom larger, recessed dots shrink). 0 = uniform size; 0.4 = the lab's 0.6×..1.4× spread.
  uniform float uStatueDepthSize;
  uniform sampler2D uMap;
  // Depth-map relief for the formed statue: in plane state each particle is pushed
  // along Z by a grayscale depth map (white = toward the camera), so the flat grid
  // gains real 3D volume instead of reading as a poster. Sphere state is untouched
  // (planePos is mixed in by uMorph). uDepthDisplace = world-space push at full
  // white→black range; uDepthInvert flips maps whose near = black.
  uniform sampler2D uDepthMap;
  uniform float uDepthDisplace;
  uniform float uDepthInvert;
  // Vertical framing lift for the formed statue only (× uPlaneHalf, morph-gated), so the
  // statue can sit higher in frame — like the lab's centred framing — without moving the
  // shared camera (whose Z the intro/scroll animate) or shifting the sphere/earth state.
  uniform float uStatueLift;
  // Horizontal framing offset for the statue only (× uPlaneHalf, morph-gated): shifts the
  // statue left/right in world so it can be centred in the layout. Sphere state untouched.
  uniform float uStatueOffsetX;
  // Statue-only uniform scale (morph-gated): multiplies the whole plane extent so the STATUE
  // can be larger/smaller than the sphere/earth without changing the shared orbit radius.
  // 1.0 = same size as the base cloud; the sphere state is untouched.
  uniform float uStatueScale;
  uniform vec3 uPointer;
  uniform float uPointerStrength;
  uniform float uPointerRadius;
  uniform float uPointerAttn;
  // Hologram-style size scan: a soft band on the vertical axis whose smoothstep EDGES
  // sweep upward, ENLARGING the dots it passes (points don't move — only the edge values
  // do). It races bottom→top over uHoloSweepDur seconds, then pauses uHoloInterval
  // seconds before the next pass. width = band softness, boost = extra size in the band.
  uniform float uHoloSweepDur;
  uniform float uHoloInterval;
  uniform float uHoloWidth;
  uniform float uHoloSizeBoost;
  // Dispersal exit: 0 = formed statue, 1 = particles flung up and out of the viewport.
  uniform float uDisperse;
  // Fresnel/rim visibility: dims particles whose sphere normal faces the camera (or
  // directly away) and keeps those at grazing angles (the silhouette / sides) bright, so
  // the cloud reads as a rim-lit shell. uFresnelPower = rim tightness, uFresnelFloor =
  // min visibility of the front-facing dots. Sphere state only (faded out by uMorph).
  uniform float uFresnelPower;
  uniform float uFresnelFloor;

  attribute vec3 aOrbit;   // (radius, theta, phi) — fixed angular position on sphere
  attribute float aSize;
  attribute vec3 aSeed;    // .z used for color mix
  attribute vec2 aPlanePos; // unit-square (x, y) in [-1, 1]

  varying float vMix;
  varying vec3 vTexColor;
  varying float vTexAlpha;
  varying float vFresnel;
  varying float vStatueDepth;
  // World-space Y of this particle, handed to the fragment shader so it can dim dots
  // that sit below the water plane's surface (the "submerged" cue).
  varying float vWorldY;

  
  vec4 sn_mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  float sn_mod289(float x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 sn_permute(vec4 x) { return sn_mod289(((x * 34.0) + 1.0) * x); }
  float sn_permute(float x) { return sn_mod289(((x * 34.0) + 1.0) * x); }
  vec4 sn_taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  float sn_taylorInvSqrt(float r) { return 1.79284291400159 - 0.85373472095314 * r; }

  vec4 sn_grad4(float j, vec4 ip) {
    const vec4 ones = vec4(1.0, 1.0, 1.0, -1.0);
    vec4 p, s;
    p.xyz = floor(fract(vec3(j) * ip.xyz) * 7.0) * ip.z - 1.0;
    p.w = 1.5 - dot(abs(p.xyz), ones.xyz);
    s = vec4(lessThan(p, vec4(0.0)));
    p.xyz = p.xyz + (s.xyz * 2.0 - 1.0) * s.www;
    return p;
  }

  float snoise4(vec4 v) {
    const vec4 C = vec4(
      0.138196601125011,  // (5 - sqrt(5))/20 = G4
      0.276393202250021,  // 2 * G4
      0.414589803375032,  // 3 * G4
      -0.447213595499958  // -1 + 4 * G4
    );
    const float F4 = 0.309016994374947451;

    // First corner
    vec4 i  = floor(v + dot(v, vec4(F4)));
    vec4 x0 = v - i + dot(i, C.xxxx);

    // Rank the components of x0 to find which simplex cell we are in.
    vec4 i0;
    vec3 isX = step(x0.yzw, x0.xxx);
    vec3 isYZ = step(x0.zww, x0.yyz);
    i0.x = isX.x + isX.y + isX.z;
    i0.yzw = 1.0 - isX;
    i0.y += isYZ.x + isYZ.y;
    i0.zw += 1.0 - isYZ.xy;
    i0.z += isYZ.z;
    i0.w += 1.0 - isYZ.z;

    // i0 now holds the values 0, 1, 2, 3 in some permutation across the channels.
    vec4 i3 = clamp(i0, 0.0, 1.0);
    vec4 i2 = clamp(i0 - 1.0, 0.0, 1.0);
    vec4 i1 = clamp(i0 - 2.0, 0.0, 1.0);

    vec4 x1 = x0 - i1 + C.xxxx;
    vec4 x2 = x0 - i2 + C.yyyy;
    vec4 x3 = x0 - i3 + C.zzzz;
    vec4 x4 = x0 + C.wwww;

    // Permutations
    i = sn_mod289(i);
    float j0 = sn_permute(sn_permute(sn_permute(sn_permute(i.w) + i.z) + i.y) + i.x);
    vec4 j1 = sn_permute(sn_permute(sn_permute(sn_permute(
                 i.w + vec4(i1.w, i2.w, i3.w, 1.0))
               + i.z + vec4(i1.z, i2.z, i3.z, 1.0))
               + i.y + vec4(i1.y, i2.y, i3.y, 1.0))
               + i.x + vec4(i1.x, i2.x, i3.x, 1.0));

    // Gradients: 7x7x6 points over a cube, mapped onto a 4-cross polytope
    vec4 ip = vec4(1.0 / 294.0, 1.0 / 49.0, 1.0 / 7.0, 0.0);

    vec4 p0 = sn_grad4(j0,   ip);
    vec4 p1 = sn_grad4(j1.x, ip);
    vec4 p2 = sn_grad4(j1.y, ip);
    vec4 p3 = sn_grad4(j1.z, ip);
    vec4 p4 = sn_grad4(j1.w, ip);

    // Normalise gradients
    vec4 norm = sn_taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    p4 *= sn_taylorInvSqrt(dot(p4, p4));

    // Mix contributions from the five corners
    vec3 m0 = max(0.6 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
    vec2 m1 = max(0.6 - vec2(dot(x3, x3), dot(x4, x4)), 0.0);
    m0 = m0 * m0;
    m1 = m1 * m1;
    return 49.0 * (
        dot(m0 * m0, vec3(dot(p0, x0), dot(p1, x1), dot(p2, x2)))
      + dot(m1 * m1, vec2(dot(p3, x3), dot(p4, x4)))
    );
  }

  // Gradient of snoise4 with respect to its SPATIAL xyz only, holding the time axis w
  // fixed — which is what a surface normal wants (the field's rate of change through
  // time doesn't tilt the surface).
  //
  // Four taps at the corners of a regular tetrahedron, rather than the six a central
  // difference would need. eps trades precision against detail: too small and float
  // error swamps the difference, too large and the result smooths over real features.
  vec3 snoise4Grad(vec3 p, float w, float eps) {
    const vec2 k = vec2(1.0, -1.0);
    return (
        k.xyy * snoise4(vec4(p + k.xyy * eps, w))
      + k.yyx * snoise4(vec4(p + k.yyx * eps, w))
      + k.yxy * snoise4(vec4(p + k.yxy * eps, w))
      + k.xxx * snoise4(vec4(p + k.xxx * eps, w))
    ) / (4.0 * eps);
  }


  // ---- Wobble height field ------------------------------------------------------
  // Fractal Brownian motion over the 4D simplex noise above: each octave doubles the
  // frequency and halves the weight, so the shell gets large slow swells WITH fine
  // detail riding on them — a single-scale field (which is all two sine waves can give
  // you) is what reads as a repeating corrugation.
  const int WOBBLE_OCTAVES = 3;
  const float WOBBLE_LACUNARITY = 2.0; // frequency step per octave
  const float WOBBLE_GAIN = 0.5;       // weight step per octave

  float wobbleFbm(vec3 p, float w) {
    float sum = 0.0;
    float amp = 1.0;
    float norm = 0.0;
    for (int i = 0; i < WOBBLE_OCTAVES; i++) {
      sum += amp * snoise4(vec4(p, w));
      norm += amp;
      p *= WOBBLE_LACUNARITY;
      // Shove each octave off the origin so their zero-crossings don't stack up there
      // (simplex noise is always 0 at lattice corners; unoffset octaves would leave a
      // visibly flat, detail-free patch wherever those coincide).
      p += 17.3;
      w *= WOBBLE_LACUNARITY;
      amp *= WOBBLE_GAIN;
    }
    return sum / norm; // back to ~[-1, 1]
  }

  // Gradient of wobbleFbm, by the tetrahedron finite-difference trick: four taps at the
  // corners of a regular tetrahedron rather than the six a central difference needs.
  // Noise has no cheap analytic derivative (the sines this replaced did — that was the
  // old dArgA_dt / dArgB_dt block), and the Fresnel rim needs the surface normal.
  // eps is a compromise: too small and float precision eats the difference, too large
  // and the normal smooths over the finest octave.
  vec3 wobbleFbmGrad(vec3 p, float w) {
    const vec2 k = vec2(1.0, -1.0);
    const float eps = 0.02;
    return (
        k.xyy * wobbleFbm(p + k.xyy * eps, w)
      + k.yyx * wobbleFbm(p + k.yyx * eps, w)
      + k.yxy * wobbleFbm(p + k.yxy * eps, w)
      + k.xxx * wobbleFbm(p + k.xxx * eps, w)
    ) / (4.0 * eps);
  }

  void main() {
    float r     = aOrbit.x;
    float theta = aOrbit.y;
    float phi   = aOrbit.z;

    // Fixed point on sphere surface, plus its parametric tangents (needed for the wave
    // normal further down).
    float su = sin(theta), cu = cos(theta);
    float sv = sin(phi),   cv = cos(phi);
    vec3 normal   = vec3(su * cv, cu, su * sv);
    vec3 dN_dtheta = vec3(cu * cv, -su, cu * sv);
    vec3 dN_dphi   = vec3(-su * sv, 0.0, su * cv);

    // Radial displacement (height field), from fbm simplex noise over this particle's
    // direction on the sphere, with TIME as the 4th noise dimension.
    //
    // This used to be two summed sine waves. Each was LINEAR in position, which makes it
    // a plane wave: one over normal.y gave latitude rings, one over (normal.x - normal.z)
    // gave diagonals, and their sum was a fixed interference lattice — only ~3 cycles
    // each way, so ~9 identical dimples covering the whole globe. Time entered as a pure
    // additive phase, so that lattice could only slide past rigidly, never change shape,
    // and the rational frequency ratios (0.7, 1.3) made the whole thing loop exactly
    // every ~126s. Noise is non-linear in position (no lattice) and the time dimension
    // makes the field evolve in place, so nothing repeats.
    vec3 nP = normal * uWobbleFreq;
    float nW = uTime * uWobbleSpeed;
    float h = wobbleFbm(nP, nW); // ~[-1, 1]

    // Keep only the NEGATIVE half of the field: crests clamp flat AT the base radius r
    // and only troughs carve inward, so the shell reads as pocked/cratered. (The previous
    // version remapped the full range into [-1, 0] instead of restricting to it, which
    // sank every particle by amp/2 on average and meant the surface essentially never
    // reached r.) uWobbleAmp is the max inward dip; particles never pass outside r.
    float relief = min(h, 0.0); // [-1, 0]

    // Crest grain. min() above clamps EVERY crest to exactly r, which lands a large share
    // of the cloud on a mathematically perfect sphere — that plateau is what reads as a
    // hard, uniform outer edge. This is a second, finer noise that roughens it.
    //
    // It is offset into a far corner of the noise domain (+41.7) so it is statistically
    // independent of the relief field rather than a scaled copy of it, and it is remapped
    // to [-1, 0] the same way, so it can only ever pull inward: r stays a hard ceiling
    // that nothing crosses, but nothing sits exactly on it either.
    //
    // Applied everywhere, not just on the crest — real surfaces carry grain into their
    // hollows too, and gating it to the plateau would only trade one visible boundary for
    // another. Costs a mean uCrestAmp/2 of overall shrink, since the field averages -0.5.
    float grainScale = uWobbleFreq * uCrestFreq;
    vec3 gP = normal * grainScale + 41.7;
    float gW = nW * 1.7; // finer detail churns faster than the swells it rides on
    float g = snoise4(vec4(gP, gW));
    float grain = (g - 1.0) * 0.5; // [-1, 0]

    float radius = r + relief * uWobbleAmp + grain * uCrestAmp;
    vec3 spherePos = normal * radius;

    // Perturbed normal of the WAVE surface (not the base sphere) — this is what the
    // Fresnel rim below uses, so wave flanks anywhere in the cloud light up when they
    // tilt toward the sides of the view, regardless of how near/far the particle is.
    // Tangents of P = normal * radius: dP = dNormal*radius + normal*dRadius. The field's
    // own 3D gradient comes from finite differences (see wobbleFbmGrad); the chain rule
    // back to the sphere's (theta, phi) params is a dot with the base normal's tangents,
    // scaled by uWobbleFreq = d(nP)/d(normal).
    vec3 gradH = wobbleFbmGrad(nP, nW);
    float dh_dt = dot(gradH, dN_dtheta * uWobbleFreq);
    float dh_dp = dot(gradH, dN_dphi   * uWobbleFreq);
    // min(h, 0) has zero slope wherever the field is clamped, so the flat crests must get
    // a flat normal too — step() gates the relief's radial term rather than branching.
    float reliefGate = uWobbleAmp * step(h, 0.0);

    // The grain's slope, on the same chain rule but through its own (coarser-to-finer)
    // domain scale. This is what actually breaks up the Fresnel rim: the grain's amplitude
    // is small but its frequency is high, and slope goes as amplitude x frequency, so it
    // perturbs the normal far more than its depth alone suggests. That is deliberate —
    // the rim reading uniform was the complaint. Turn uCrestAmp down if it sparkles.
    vec3 gradG = snoise4Grad(gP, gW, 0.01);
    float dg_dt = dot(gradG, dN_dtheta * grainScale);
    float dg_dp = dot(gradG, dN_dphi   * grainScale);
    float grainGate = uCrestAmp * 0.5; // d(grain)/dg = 0.5, from the [-1, 0] remap

    float dRad_dt = reliefGate * dh_dt + grainGate * dg_dt;
    float dRad_dp = reliefGate * dh_dp + grainGate * dg_dp;
    vec3 dP_dtheta = dN_dtheta * radius + normal * dRad_dt;
    vec3 dP_dphi   = dN_dphi   * radius + normal * dRad_dp;
    vec3 waveCross = cross(dP_dtheta, dP_dphi);
    float waveLen = length(waveCross);
    // Guard the poles (tangents degenerate there) by falling back to the radial normal.
    vec3 waveNormal = waveLen > 1e-5 ? waveCross / waveLen : normal;
    if (dot(waveNormal, normal) < 0.0) waveNormal = -waveNormal;
    // Depth-map Z relief. Sample the depth at this particle's plane UV and push it
    // along Z, centred on 0 so the statue stays put (near features come toward the
    // camera, far ones recede). Only the plane state uses this — pos mixes it in by uMorph.
    vec2 planeUv = aPlanePos * 0.5 + 0.5;
    float planeDepth = texture2D(uDepthMap, planeUv).r;
    planeDepth = mix(planeDepth, 1.0 - planeDepth, uDepthInvert);
    float planeZ = (planeDepth - 0.5) * uDepthDisplace;
    vStatueDepth = planeDepth; // 0 = recessed/far, 1 = raised/near — drives the depth shading
    vec3 planePos  = vec3(aPlanePos.x * uPlaneHalf * uTexAspect + uStatueOffsetX * uPlaneHalf, aPlanePos.y * uPlaneHalf + uStatueLift * uPlaneHalf, planeZ) * uStatueScale;
    vec3 pos = mix(spherePos, planePos, uMorph);

    // Dispersal exit (experiment): as uDisperse 0→1, fling each particle upward with a
    // per-particle random lateral scatter and speed, so the FORMED statue flies up and
    // out of the viewport. Gated by uMorph so it only affects the statue state — the
    // earth/sphere reuse is untouched when uMorph = 0.
    float rndX = fract(aSeed.x * 1.7) - 0.5;
    float rndZ = fract(aSeed.y * 1.3) - 0.5;
    float rndSpd = 0.6 + fract(aSeed.x + aSeed.y * 2.0); // ~0.6 .. 1.6 per particle
    vec3 disp = vec3(rndX * 2.5, rndSpd * 9.0, rndZ * 2.5);
    pos += disp * (uDisperse * uMorph);

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vec3 toPointer = worldPos.xyz - uPointer;
    float d2 = dot(toPointer, toPointer);
    float falloff = exp(-d2 / max(0.0001, uPointerRadius * uPointerRadius));
    worldPos.xyz += normalize(toPointer + vec3(1e-4)) * falloff * uPointerStrength * uPointerAttn * mix(0.04, 0.35, uMorph);

    // Hand the final world height to the fragment shader for the submerge dimming.
    vWorldY = worldPos.y;

    vMix = aSeed.z * 0.5 + 0.5;

    // Sample the statue texture at this particle's plane UV — used by the fragment
    // shader to colour and alpha-mask the particle when in plane state.
    vec2 uv = aPlanePos * 0.5 + 0.5;
    vec4 tex = texture2D(uMap, uv);
    vTexColor = tex.rgb;
    vTexAlpha = tex.a;

    // UNIFORM sizing for the statue: every dot is the same base size (uStatueDotSize),
    // gently enlarged with depth so the
    // nearer relief reads slightly bigger — it does NOT encode luminance. The image now
    // reads from COLOUR + the depth-map Z relief, not from dot size. Silhouette-gated by
    // tex.a below so cells outside the statue collapse to nothing. Sphere state (uMorph = 0)
    // keeps the per-particle random aSize.
    // Depth→size cue: centred on 1.0 (mid-depth), spreading to 1±uStatueDepthSize so raised
    // dots are larger and recessed smaller. At uStatueDepthSize = 0.4 this equals the lab's
    // 0.6 + depth·0.8. Scaled by uStatueDotSize below.
    float lit = mix(1.0 - uStatueDepthSize, 1.0 + uStatueDepthSize, planeDepth);
    // Hologram size scan: a soft band races up the vertical (uv.y) axis then pauses.
    // Over uHoloSweepDur seconds scanPos travels from just below the bottom to just past
    // the top (dots in the band grow by uHoloSizeBoost); for the remaining uHoloInterval
    // seconds it sits off the top edge — NO wrap — so the band is idle between passes.
    // Folded into statueSize (× tex.a here, × uMorph below) so it's silhouette-gated and
    // only fires on the formed statue.
    float holoPeriod = uHoloSweepDur + uHoloInterval;
    float sweep = mod(uTime, holoPeriod) / max(0.0001, uHoloSweepDur); // 0..1 sweep, >1 idle
    float scanPos = mix(-uHoloWidth, 1.0 + uHoloWidth, sweep);
    float dEdge = abs(uv.y - scanPos);
    float scanBand = 1.0 - smoothstep(0.0, uHoloWidth, dEdge);
    // uStatueDotSize scales the whole statue size (base + holo boost) so the scan stays
    // proportional to the dot size regardless of how small/large the dots are set.
    float statueSize = tex.a * uStatueDotSize * (lit + scanBand * uHoloSizeBoost);
    // Sphere keeps the per-particle random aSize; the statue swaps to the uniform
    // statueSize (no aSize), so plane-state dots are all one size like the lab.
    float sizeFactor = mix(aSize, statueSize, uMorph);

    vec4 mvPosition = viewMatrix * worldPos;

    // Rim / Fresnel driven by the WAVE normal: bright where a wave flank faces the sides
    // of the view (normal perpendicular to the eye), dim where it faces the camera (or
    // away). abs() so both facings dim equally. Because it uses the wave normal — not the
    // sphere silhouette or the particle's depth — every wave across the cloud is
    // emphasized, near or far. morph-gated so the flat statue is unaffected. normalMatrix
    // is three's auto-injected model-view normal matrix.
    vec3 nView = normalize(normalMatrix * waveNormal);
    vec3 vDir = normalize(-mvPosition.xyz);
    float fres = pow(1.0 - abs(dot(nView, vDir)), uFresnelPower);
    vFresnel = mix(mix(uFresnelFloor, 1.0, fres), 1.0, uMorph);

    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = sizeFactor * uSizeScale * uPixelRatio / max(0.0001, -mvPosition.z);
  }
`,Pn=`
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uTint;
  uniform float uOpacity;
  uniform float uMorph;
  uniform float uStatueColorGain;
  uniform float uCloudColorGain;
  uniform float uCloudBrightness;
  uniform float uHexShape;
  uniform float uStatueDepthDim;
  // Submerge dimming (earth/atmosphere reused behind #account-steps, and the hero water
  // rise): dots below the water surface fade toward uSubmergeAlpha. uWaterY = the water
  // plane's world height (fed per-frame from globe.ts); uSubmergeBand = the soft fade
  // depth below the surface; uSubmergeAlpha = alpha of a fully-submerged dot (1 = off).
  uniform float uWaterY;
  uniform float uSubmergeBand;
  uniform float uSubmergeAlpha;

  varying float vMix;
  varying vec3 vTexColor;
  varying float vTexAlpha;
  varying float vFresnel;
  varying float vStatueDepth;
  varying float vWorldY;

  void main() {
    if (uOpacity < 0.01) discard;
    // Sprite mask: round dot, or a pointy-top hexagon for the formed statue. The hex
    // is gated by uMorph so the sphere/earth dots stay round; both hit their edge at 0.5.
    vec2 pc = gl_PointCoord - 0.5;
    vec2 pa = abs(pc);
    float hexD = max(pa.y * 0.8660254 + pa.x * 0.5, pa.x);
    float d = mix(length(pc), hexD, uHexShape * uMorph);
    float a = 1.0 - smoothstep(0.4, 0.5, d);
    if (a <= 0.0) discard;
    vec3 baseCol = mix(uColorA, uColorB, vMix);
    // Sphere/earth-state colour intensity. Two SEPARATE knobs, because "more intense"
    // pulls two ways under ACES tone mapping:
    //   uCloudColorGain — extrapolates away from grey to raise SATURATION (same trick
    //     as uStatueColorGain below). This is what actually makes the green greener.
    //   uCloudBrightness — raises luminance to feed the bloom pass. Past ~1.5 ACES rolls
    //     saturated highlights toward WHITE, so over-cranking this de-greens the cloud.
    // Applied to baseCol only, so the statue (vTexColor) keeps its own grading.
    float baseLum = dot(baseCol, vec3(0.299, 0.587, 0.114));
    baseCol = mix(vec3(baseLum), baseCol, uCloudColorGain) * uCloudBrightness;
    vec3 col = mix(baseCol, vTexColor, uMorph);
    col = col * mix(vec3(1.0), uTint, uMorph);
    // In plane state, push colour intensity: extrapolate away from grey to raise
    // saturation so the statue's dots read vivid rather than washed out. Blended in by
    // uMorph so the sphere state is untouched. uStatueColorGain tunable in the debug GUI.
    float cl = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(col, mix(vec3(cl), col, uStatueColorGain), uMorph);
    // Depth shading: dim the RECESSED dots (low vStatueDepth) and keep RAISED dots bright,
    // so brightness encodes the relief. Because the statue is viewed head-on (Z relief along
    // the view axis, no parallax) and blends additively (no occlusion), this shading is what
    // actually makes the 3D read. uStatueDepthDim = brightness of the deepest dots (1 = off).
    // Morph-gated so the sphere/earth state is untouched.
    float depthShade = mix(1.0, mix(uStatueDepthDim, 1.0, vStatueDepth), uMorph);
    col *= depthShade;
    // Sculpt with luminance: silhouette alpha gates outside the statue,
    // a sqrt-lifted, floored luminance modulates inside so highlights pop
    // without dark interiors being fully discarded.
    float intensity = dot(vTexColor, vec3(0.299, 0.587, 0.114));
    float lum = mix(0.4, 1.0, sqrt(intensity));
    float silhouette = mix(1.0, vTexAlpha * lum, uMorph);
    float alpha = a * uOpacity * silhouette * vFresnel;
    // "Submerged" dimming: fade dots that sit below the water surface (vWorldY < uWaterY)
    // toward uSubmergeAlpha over a soft band, so the earth/atmosphere reads as sinking
    // under the risen water plane. Earth/sphere state only (× (1.0 - uMorph)) so the
    // statue phase — where the water is cleared — is untouched.
    float submerged = smoothstep(uWaterY, uWaterY - uSubmergeBand, vWorldY) * (1.0 - uMorph);
    // Dim COLOUR as well as alpha. Alpha alone barely changes the bright, bloomed front
    // dots (bloom dominates) while the already-dark far side vanishes — which reads as a
    // depth/backside effect instead of a horizontal waterline. Dimming colour makes the
    // front respond too, so the cut reads as vertical on both hemispheres.
    float submergeDim = mix(1.0, uSubmergeAlpha, submerged);
    col *= submergeDim;
    alpha *= submergeDim;
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Fn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,In=`
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    // Broad, soft radial falloff from centre (elliptical, following the plane's shape).
    float d = length(vUv - 0.5) * 2.0;
    float glow = smoothstep(1.0, 0.0, d);
    glow = pow(glow, 1.1);
    // Additive: rgb carries the light, alpha kept at 1 (AdditiveBlending uses srcAlpha·rgb).
    gl_FragColor = vec4(uColor * glow * uIntensity, 1.0);
  }
`;function Ln(e,t){return e+Math.random()*(t-e)}function Rn(e){let t={wobbleAmp:Ue,wobbleFreq:Qe,wobbleSpeed:nt,crestAmp:St,crestFreq:tt,size:10,opacity:1,colorA:Je,colorB:$e,rMult:ut,morph:0},n=new ne(new Uint8Array([0,0,0,0]),1,1,ce);n.needsUpdate=!0;let r=new ne(new Uint8Array([128,128,128,255]),1,1,ce);r.needsUpdate=!0;let i={uTime:{value:0},uWobbleAmp:{value:t.wobbleAmp},uWobbleFreq:{value:t.wobbleFreq},uWobbleSpeed:{value:t.wobbleSpeed},uCrestAmp:{value:t.crestAmp},uCrestFreq:{value:t.crestFreq},uSizeScale:{value:t.size},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uColorA:{value:new H(t.colorA)},uColorB:{value:new H(t.colorB)},uTint:{value:new H(1,1,1)},uOpacity:{value:t.opacity},uMorph:{value:t.morph},uPlaneHalf:{value:1},uMap:{value:n},uTexAspect:{value:1},uDepthMap:{value:r},uDepthDisplace:{value:.6},uDepthInvert:{value:0},uStatueLift:{value:0},uStatueOffsetX:{value:.15},uStatueScale:{value:1.12},uStatueDepthDim:{value:1.5},uStatueDepthSize:{value:.35},uHexShape:{value:1},uStatueDotSize:{value:2.65},uStatueColorGain:{value:1.4},uCloudColorGain:{value:We},uCloudBrightness:{value:Ze},uHoloSweepDur:{value:.6},uHoloInterval:{value:2.5},uHoloWidth:{value:.05},uHoloSizeBoost:{value:.6},uDisperse:{value:0},uFresnelPower:{value:2},uFresnelFloor:{value:.2},uPointer:{value:new b},uPointerStrength:{value:0},uPointerRadius:{value:.6},uPointerAttn:{value:1},uWaterY:{value:-1e3},uSubmergeBand:{value:.27},uSubmergeAlpha:{value:.2}},a=new P({vertexShader:Nn,fragmentShader:Pn,uniforms:i,transparent:!0,depthWrite:!1}),o=null,c=null,l=1,u=null,d=null,f=new H(`#0e5a3c`),p={value:.65},m=null,g=!0,_=new b,v=new b,y=0,x=0,S=new s,C=new s,w={yaw:.4,pitch:.3,leftLimit:-.25,rightLimit:.15,bottomLimit:-.2,topLimit:.35},T=()=>{if(!o)return;let e=l*t.rMult,n=o.getAttribute(`aOrbit`);for(let t=0;t<U;t++)n.setX(t,e);n.needsUpdate=!0,i.uPlaneHalf.value=e},E=n=>{l=n;let r=l*t.rMult,s=new Float32Array(U*3),d=new Float32Array(U),f=new Float32Array(U*3),p=new Float32Array(U*2);for(let e=0;e<U;e++){let t=Math.acos(2*Math.random()-1),n=Math.random()*Math.PI*2;s[e*3+0]=r,s[e*3+1]=t,s[e*3+2]=n,d[e]=Ln(.6,1.6),f[e*3+0]=Math.random()*100,f[e*3+1]=Math.random()*100,f[e*3+2]=Math.random()*2-1,p[e*2+0]=Math.random()*2-1,p[e*2+1]=Math.random()*2-1}o=new le,o.setAttribute(`position`,new R(new Float32Array(U*3),3)),o.setAttribute(`aOrbit`,new R(s,3)),o.setAttribute(`aSize`,new R(d,1)),o.setAttribute(`aSeed`,new R(f,3)),o.setAttribute(`aPlanePos`,new R(p,2));let m=Math.max(r+t.wobbleAmp,r*Math.SQRT2)+1;o.boundingSphere=new re(new b,m),i.uPlaneHalf.value=r,c=new ke(o,a),c.frustumCulled=!1,e.add(c),u&&=(F(),null)},D=e=>{t.rMult=e,T()},O=e=>{i.uTime.value+=e,i.uWobbleAmp.value=t.wobbleAmp,i.uWobbleFreq.value=t.wobbleFreq,i.uWobbleSpeed.value=t.wobbleSpeed,i.uCrestAmp.value=t.crestAmp,i.uCrestFreq.value=t.crestFreq,i.uSizeScale.value=t.size,i.uOpacity.value=t.opacity,i.uMorph.value=t.morph;let n=1-Math.exp(-e*6),r=1-Math.exp(-e*4);if(v.lerp(_,n),x+=(y-x)*r,i.uPointer.value.copy(v),i.uPointerStrength.value=x,c){c.visible=t.opacity>0;let e=i.uTime.value,r=t.morph;C.lerp(S,n),c.rotation.y=Math.sin(e)*.05+r*(Math.sin(e*.35)*.14+C.x*w.yaw),c.rotation.x=r*(Math.sin(e*.27)*.07-C.y*w.pitch)}if(d&&c){let e=d.material;e.uniforms.uIntensity.value=p.value*t.morph*t.opacity,d.visible=e.uniforms.uIntensity.value>.001,d.rotation.set(-c.rotation.x,-c.rotation.y,0)}},k=e=>{e?(_.copy(e),y=1):(y=0,S.set(0,0))},A=(e,t)=>{S.set(w.leftLimit+(e+1)*.5*(w.rightLimit-w.leftLimit),w.bottomLimit+(t+1)*.5*(w.topLimit-w.bottomLimit))},j=()=>{d&&(d.geometry.dispose(),d.material.dispose()),c&&e.remove(c),o?.dispose(),a.dispose()},M=e=>{t.colorA=e,i.uColorA.value.set(e)},N=e=>{t.colorB=e,i.uColorB.value.set(e)},ee=e=>{let t=e.image;if(!t)return;let n=t.naturalWidth||t.width,r=t.naturalHeight||t.height;if(!n||!r)return;let i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)return;a.drawImage(t,0,0,n,r);let o=a.getImageData(0,0,n,r).data,s=0;for(let e=3;e<o.length;e+=4)o[e]>=128&&s++;m={data:o,w:n,h:r,frac:Math.max(.05,s/(n*r))}},F=()=>{if(!o)return;let e=i.uTexAspect.value||1,t=o.getAttribute(`aPlanePos`);if(m){let{data:n,w:r,h:i}=m,a=Math.floor(U*.97/m.frac),o=Math.max(2,Math.round(Math.sqrt(a*e*.8660254))),s=e,c=2*s/(o-1),l=c*.8660254,u=Math.floor(2/l)+1,d=[],f=[];for(let e=0;e<u;e++){let t=g?e%2*.5*c:0,a=-1+e*l,u=(a+1)/2,p=Math.min(i-1,Math.max(0,Math.floor((1-u)*i)));for(let e=0;e<o;e++){let i=(-s+e*c+t)/s,o=i*.5+.5,l=Math.min(r-1,Math.max(0,Math.floor(o*r)));n[(p*r+l)*4+3]<128||(d.push(i),f.push(a))}}let p=d.length;for(let e=0;e<U;e++){let n=e<p?e:Math.floor(Math.random()*p);t.setXY(e,d[n]??0,f[n]??0)}}else{let n=Math.max(1,Math.round(Math.sqrt(U*e))),r=Math.ceil(U/n);for(let e=0;e<U;e++){let i=e%n,a=Math.floor(e/n),o=g?a%2*.5:0,s=(i+.5+o)/n,c=1-(a+.5)/r;t.setXY(e,s*2-1,c*2-1)}}t.needsUpdate=!0,I()},I=()=>{if(d||!c)return;let e=i.uPlaneHalf.value,t=new te(e*3.6,e*2.8),n=new P({vertexShader:Fn,fragmentShader:In,uniforms:{uColor:{value:f},uIntensity:{value:0}},transparent:!0,depthWrite:!1,blending:2});d=new h(t,n),d.position.set(0,i.uStatueLift.value*e+e*.2,-e*.5),d.renderOrder=-1,c.add(d)};return{state:t,get object(){return c},get colorUniformA(){return i.uColorA.value},get colorUniformB(){return i.uColorB.value},get tintUniform(){return i.uTint.value},get pointerAttnUniform(){return i.uPointerAttn},get statueDotSizeUniform(){return i.uStatueDotSize},get statueColorGainUniform(){return i.uStatueColorGain},get cloudColorGainUniform(){return i.uCloudColorGain},get cloudBrightnessUniform(){return i.uCloudBrightness},get holoSweepDurUniform(){return i.uHoloSweepDur},get holoIntervalUniform(){return i.uHoloInterval},get holoWidthUniform(){return i.uHoloWidth},get holoSizeBoostUniform(){return i.uHoloSizeBoost},get disperseUniform(){return i.uDisperse},get fresnelPowerUniform(){return i.uFresnelPower},get fresnelFloorUniform(){return i.uFresnelFloor},get depthDisplaceUniform(){return i.uDepthDisplace},get depthInvertUniform(){return i.uDepthInvert},get statueLiftUniform(){return i.uStatueLift},get statueOffsetXUniform(){return i.uStatueOffsetX},get statueScaleUniform(){return i.uStatueScale},get statueDepthDimUniform(){return i.uStatueDepthDim},get statueDepthSizeUniform(){return i.uStatueDepthSize},get statueGlowColorUniform(){return f},get statueGlowIntensityUniform(){return p},get waterYUniform(){return i.uWaterY},get submergeBandUniform(){return i.uSubmergeBand},get submergeAlphaUniform(){return i.uSubmergeAlpha},get statueTilt(){return w},get hexShapeUniform(){return i.uHexShape},init:E,tick:O,setRadius:D,setColorA:M,setColorB:N,setStatueTexture:(e,t)=>{i.uMap.value=e,i.uTexAspect.value=t,ee(e),o?F():u=e},setDepthTexture:e=>{e.colorSpace=``,i.uDepthMap.value=e},setHexPack:e=>{g=e,F()},setPointer:k,setPointerScreen:A,get raycastRadius(){return l*t.rMult},dispose:j}}var $=700,zn=.4,Bn=2,Vn=.6,Hn=1.4,Un=.045,Wn=.28,Gn=.05,Kn=.14,qn=`#8feede`,Jn=`#f7fffb`,Yn=.9,Xn=.75,Zn=1.75,Qn=.06,$n=1.35,er=.14,tr=.3,nr=.45,rr=.35,ir=.65,ar=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSizeScale;
  uniform float uShellRadius;
  uniform float uStartRadius;
  uniform float uEndRadius;
  uniform float uDriftSpeed;
  uniform float uDriftEase;
  uniform float uOrbitTurns;
  uniform float uOrbitEase;
  uniform float uBirthFade;
  uniform float uDeathFade;
  uniform float uFarShrink;

  attribute float aSize;
  attribute float aPhase;
  attribute float aSeed;
  attribute float aSpeed;

  varying float vDepthAlpha;
  varying float vTwinkle;
  varying float vLifeAlpha;
  varying float vMix;

  void main() {
    // Looping lifetime, 0 (born at the surface) → 1 (dissolved at the far edge).
    float life = fract(uTime * uDriftSpeed * aSpeed + aSeed);
    // Ease so particles linger near the surface then accelerate away as they recede.
    float eased = pow(life, uDriftEase);
    float radius = mix(uStartRadius, uEndRadius, eased);

    // Orbit: sweep each particle around the cloud's Y axis as it lives, so it arcs
    // around the globe instead of only fleeing it.
    //
    // The angle is driven by LIFE, not raw uTime. Deriving an angular velocity from the
    // current radius and multiplying by elapsed time would jitter badly: as radius
    // drifts, a tiny change in that rate multiplied by an ever-growing uTime swings the
    // angle wildly frame to frame. Anchoring to life keeps every particle's path a
    // continuous function of its own cycle. The wrap at life 1 -> 0 is invisible because
    // the birth/death fades already pin alpha to 0 at both ends.
    //
    // uOrbitEase < 1 front-loads the sweep into the slow, near-surface part of the
    // drift, so the stream shears into trailing arms as it recedes. Per-particle
    // variation is free: aSeed staggers the phase and aSpeed the rate, so no extra
    // attribute is needed to break the lockstep a rigid tumble suffers from.
    float ang = uOrbitTurns * 6.2831853 * pow(life, uOrbitEase);
    float ca = cos(ang);
    float sa = sin(ang);
    // position holds the unit outward direction; rotate it, then scale by the drifting
    // radius. The tumble still lives in modelMatrix on top of this.
    vec3 dir = vec3(
      position.x * ca - position.z * sa,
      position.y,
      position.x * sa + position.z * ca
    );
    vec3 localPos = dir * radius;
    vec4 worldPos = modelMatrix * vec4(localPos, 1.0);

    vec4 mvPosition = viewMatrix * worldPos;
    // Sphere-center depth in view space. The cloud is centred on the globe (origin),
    // so this is just the camera→origin distance regardless of spin/parallax.
    vec4 centerView = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);

    // The cloud's scale, read straight off the model matrix: parallax/tumble are pure
    // rotations, which don't change a column's length, so this column length IS the
    // scale scroll.ts tweens onto the group. Everything below that mixes world-space
    // quantities with the local-space uniforms has to divide it back out.
    float mscale = length(modelMatrix[0].xyz);

    // rel > 0 : particle is nearer the camera than centre (front) → fade out.
    // rel < 0 : particle is behind the centre (back) → full alpha.
    // rel is world-space (already scaled) but uShellRadius is a local-space radius, so
    // without mscale the ratio drifts as the globe shrinks and the fade over-shoots.
    float rel = mvPosition.z - centerView.z;
    float depthT = clamp(rel / max(1e-4, uShellRadius * mscale), -1.0, 1.0);
    vDepthAlpha = 1.0 - smoothstep(-0.5, 0.5, depthT);

    // Fade in at birth (no pop at the surface) and out at death (dissolve into distance).
    float birth = smoothstep(0.0, uBirthFade, life);
    float death = 1.0 - smoothstep(1.0 - uDeathFade, 1.0, life);
    vLifeAlpha = birth * death;

    vTwinkle = 0.7 + 0.3 * sin(uTime * 0.6 + aPhase * 6.2831853);
    vMix = aPhase;

    // Shrink as it recedes to reinforce the "going further away" read.
    float sizeLife = mix(1.0, uFarShrink, life);

    gl_Position = projectionMatrix * mvPosition;
    // mscale keeps the dots shrinking WITH the cloud. gl_PointSize is a screen-space
    // size, so distance attenuation alone leaves every dot the same pixel size as the
    // group scales down — the cloud would contract but read as denser, not smaller.
    // (Same trap as PointsMaterial.size on the earth dots.)
    gl_PointSize = aSize * sizeLife * mscale * uSizeScale * uPixelRatio / max(0.0001, -mvPosition.z);
  }
`,or=`
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;

  varying float vDepthAlpha;
  varying float vTwinkle;
  varying float vLifeAlpha;
  varying float vMix;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = 1.0 - smoothstep(0.35, 0.5, d);
    if (a <= 0.0) discard;
    float alpha = a * uOpacity * vDepthAlpha * vTwinkle * vLifeAlpha;
    if (alpha <= 0.001) discard;
    vec3 col = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(col, alpha);
  }
`;function sr(e,t){return e+Math.random()*(t-e)}function cr(e){let t=new i;e.add(t);let n={startMult:Xn,endMult:Zn,driftSpeed:Qn,driftEase:$n,orbitTurns:rr,orbitEase:ir,birthFade:er,deathFade:tr,farShrink:nr,sizeScale:11},r={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uSizeScale:{value:n.sizeScale},uShellRadius:{value:1},uStartRadius:{value:1},uEndRadius:{value:1},uDriftSpeed:{value:n.driftSpeed},uDriftEase:{value:n.driftEase},uOrbitTurns:{value:n.orbitTurns},uOrbitEase:{value:n.orbitEase},uBirthFade:{value:n.birthFade},uDeathFade:{value:n.deathFade},uFarShrink:{value:n.farShrink},uColorA:{value:new H(qn)},uColorB:{value:new H(Jn)},uOpacity:{value:Yn}},a=new P({vertexShader:ar,fragmentShader:or,uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,blending:2}),o=null,s=null,c=1,l=0,u=new b(0,1,0),d=new Ne,f=0,p=0,m=()=>{r.uStartRadius.value=c*n.startMult,r.uEndRadius.value=c*n.endMult,r.uShellRadius.value=c*n.endMult,r.uDriftSpeed.value=n.driftSpeed,r.uDriftEase.value=n.driftEase,r.uOrbitTurns.value=n.orbitTurns,r.uOrbitEase.value=n.orbitEase,r.uBirthFade.value=n.birthFade,r.uDeathFade.value=n.deathFade,r.uFarShrink.value=n.farShrink,r.uSizeScale.value=n.sizeScale};return{group:t,get object(){return s},opacityUniform:r.uOpacity,state:n,init:e=>{c=e;let n=new Float32Array($*3),r=new Float32Array($),i=new Float32Array($),l=new Float32Array($),u=new Float32Array($);for(let e=0;e<$;e++){let t=Math.acos(2*Math.random()-1),a=Math.random()*Math.PI*2;n[e*3+0]=Math.sin(t)*Math.cos(a),n[e*3+1]=Math.cos(t),n[e*3+2]=Math.sin(t)*Math.sin(a),r[e]=sr(zn,Bn),i[e]=Math.random(),l[e]=Math.random(),u[e]=sr(Vn,Hn)}o=new le,o.setAttribute(`position`,new R(n,3)),o.setAttribute(`aSize`,new R(r,1)),o.setAttribute(`aPhase`,new R(i,1)),o.setAttribute(`aSeed`,new R(l,1)),o.setAttribute(`aSpeed`,new R(u,1)),m(),s=new ke(o,a),s.frustumCulled=!1,t.add(s)},tick:e=>{l+=e,r.uTime.value=l;let n=Wn*(.5*Math.sin(l*.13)+.5*Math.sin(l*.29+1.3)),i=l*Gn;u.set(Math.sin(n)*Math.cos(i),Math.cos(n),Math.sin(n)*Math.sin(i)).normalize(),s&&(d.setFromAxisAngle(u,Un*e),s.quaternion.premultiply(d));let a=1-Math.exp(-e*3);t.rotation.x+=(f-t.rotation.x)*a,t.rotation.y+=(p-t.rotation.y)*a},setParallax:(e,t)=>{f=-t*Kn,p=e*Kn},applyState:m,dispose:()=>{e.remove(t),o?.dispose(),a.dispose()}}}var lr=.35,ur=160,dr=10;function fr(e,t,n,r=dr){let i=new Float32Array(t*3),a=n.getSize(new b),o=n.min,s=Math.max(a.x,a.y,a.z)*.5,c=4*Math.PI*s*s*lr,l=Math.max(Math.sqrt(c/Math.max(1,t)),1e-6),u=Math.min(ur,Math.max(1,Math.ceil(a.x/l))),d=Math.min(ur,Math.max(1,Math.ceil(a.y/l))),f=Math.min(ur,Math.max(1,Math.ceil(a.z/l))),p=a.x/u||1,m=a.y/d||1,h=a.z/f||1,g=new Int32Array(u*d*f).fill(-1),_=new Int32Array(t).fill(-1),v=(e,t)=>e<0?0:e>=t?t-1:e,y=(e,t,n)=>{let r=v(Math.floor((e-o.x)/p),u),a=v(Math.floor((t-o.y)/m),d),s=v(Math.floor((n-o.z)/h),f),c=1/0;for(let o=-1;o<=1;o++){let l=s+o;if(!(l<0||l>=f))for(let o=-1;o<=1;o++){let s=a+o;if(!(s<0||s>=d))for(let a=-1;a<=1;a++){let o=r+a;if(o<0||o>=u)continue;let f=g[(l*d+s)*u+o];for(;f!==-1;){let r=i[f*3]-e,a=i[f*3+1]-t,o=i[f*3+2]-n,s=r*r+a*a+o*o;s<c&&(c=s),f=_[f]}}}}return c},x=new b,S=0,C=0,w=0;for(let n=0;n<t;n++){let t=-1;for(let n=0;n<r;n++){e.sample(x);let n=y(x.x,x.y,x.z);n>t&&(t=n,S=x.x,C=x.y,w=x.z)}i[n*3]=S,i[n*3+1]=C,i[n*3+2]=w;let a=v(Math.floor((S-o.x)/p),u),s=v(Math.floor((C-o.y)/m),d),c=(v(Math.floor((w-o.z)/h),f)*d+s)*u+a;_[n]=g[c],g[c]=n}return i}function pr(){return{colorNear:{value:new H(ht)},colorFar:{value:new H(st)},colorGain:{value:rt},brightness:{value:Ge},center:{value:new b},radius:{value:1},waterY:{value:-1e3},submergeBand:{value:.27},submergeAlpha:{value:.2}}}function mr(e,t,n){t.computeBoundingSphere();let r=t.boundingSphere;r&&(n.center.value.copy(r.center),n.radius.value=r.radius),e.onBeforeCompile=e=>{e.uniforms.uDepthCenter=n.center,e.uniforms.uDepthRadius=n.radius,e.uniforms.uColorNear=n.colorNear,e.uniforms.uColorFar=n.colorFar,e.uniforms.uColorGain=n.colorGain,e.uniforms.uBrightness=n.brightness,e.uniforms.uSubWaterY=n.waterY,e.uniforms.uSubBand=n.submergeBand,e.uniforms.uSubAlpha=n.submergeAlpha,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vEarthDepthT;
varying float vSubWorldY;
uniform vec3 uDepthCenter;
uniform float uDepthRadius;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 earthView = modelViewMatrix * vec4( transformed, 1.0 );
vec4 earthCenterView = modelViewMatrix * vec4( uDepthCenter, 1.0 );
float earthScale = length( modelViewMatrix[0].xyz );
float earthR = max( 1e-4, uDepthRadius * earthScale );
vEarthDepthT = smoothstep( -earthR, earthR, earthView.z - earthCenterView.z );
vSubWorldY = ( modelMatrix * vec4( transformed, 1.0 ) ).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vEarthDepthT;
varying float vSubWorldY;
uniform vec3 uColorNear;
uniform vec3 uColorFar;
uniform float uColorGain;
uniform float uBrightness;
uniform float uSubWaterY;
uniform float uSubBand;
uniform float uSubAlpha;`).replace(`#include <map_particle_fragment>`,`#include <map_particle_fragment>
vec3 earthCol = mix( uColorFar, uColorNear, vEarthDepthT );
float earthLum = dot( earthCol, vec3( 0.299, 0.587, 0.114 ) );
earthCol = mix( vec3( earthLum ), earthCol, uColorGain ) * uBrightness;
diffuseColor.rgb = earthCol;
float earthSubmerged = smoothstep( uSubWaterY, uSubWaterY - uSubBand, vSubWorldY );
float earthSubDim = mix( 1.0, uSubAlpha, earthSubmerged );
diffuseColor.rgb *= earthSubDim;
diffuseColor.a *= earthSubDim;`)}}function hr(e){let t=new ge({powerPreference:`high-performance`,canvas:e,antialias:!1,stencil:!1});t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.outputColorSpace=r,t.toneMapping=0,t.toneMappingExposure=Ye;let{width:n,height:o}=e.getBoundingClientRect(),c=Math.max(1,n),l=Math.max(1,o);t.setSize(c,l,!1);let u=new ue;u.background=new H(ct);let d=new De(35,c/l,.1,100);d.position.set(0,0,5);let f=new we,p=new s;u.add(new Me(Ke,xt));let m=new Le(lt,5);m.position.set(0,2,0),u.add(m),new se(1);let{composer:h,vignette:g,bloom:_}=Dn(t,u,d,c,l),v=new kt,y=new i;y.rotation.y=-Math.PI/2,u.add(y);let x=Mn(u,m),S=Rn(u),C=cr(u),w=null,T=pr(),E=d.position.z,D=null,O=!1,k=null,j=e=>{document.readyState===`complete`?setTimeout(e,0):window.addEventListener(`load`,()=>e(),{once:!0})},M,N,ee=new Promise((e,t)=>{M=e,N=t}),P=new Promise(e=>{j(()=>{new a().load(`./images/scene/green_statue.webp`,t=>{let n=t.image.width/t.image.height;S.setStatueTexture(t,n),e()},void 0,t=>{console.error(`[globe] failed to load statue texture`,t),e()}),new a().load(`./images/scene/depth.png`,e=>S.setDepthTexture(e),void 0,e=>console.error(`[globe] failed to load statue depth map`,e))})}),F=Promise.all([ee,P]).then(([e])=>e),te=()=>{if(!w)return;let e=new ve().setFromObject(w),t=e.getSize(new b),n=e.getCenter(new b);w.position.sub(n),k={halfW:t.x/2,halfH:t.y/2,baseY:e.min.y-n.y},x.setGroupBaseY(k.baseY)},ne=()=>{if(!k)return;let t=A.degToRad(d.fov),n=Math.max(d.aspect,e.clientWidth/Math.max(1,e.clientHeight)),r=k.halfH/Math.tan(t/2),i=k.halfW/Math.tan(t/2)/n,a=Math.max(r,i)*1.3;E=a,d.position.set(0,0,a),d.lookAt(0,0,0)},I=new Ie,ae=1,L=0,oe=window.scrollY,ce=()=>{let e=window.scrollY,t=e-oe;t>0?ae=1:t<0&&(ae=-1),L+=t,oe=e};window.addEventListener(`scroll`,ce,{passive:!0});let z=()=>e.style.opacity!==``&&Number(e.style.opacity)===0,de=()=>{I.update();let e=Math.min(I.getDelta(),.05);if(z())return;y.rotation.y+=e*(ae*.15+L*.003),L*=Math.exp(-e*6),x.tickTime(e);let t=x.group.position.y;S.waterYUniform.value=t,T.waterY.value=t,S.tick(e),C.tick(e),O&&(d.position.y=-.2*S.state.morph,d.lookAt(0,0,0)),h.render(e)};t.setAnimationLoop(de);let pe=()=>{t.setAnimationLoop(document.hidden?null:de)};document.addEventListener(`visibilitychange`,pe),j(()=>v.load(wt,e=>{let t=null;if(e.scene.traverse(e=>{!t&&e.isMesh&&(t=e)}),!t){console.error(`[globe] no mesh found in model to sample`,wt),N(Error(`no mesh to sample`));return}let n=t,r=new En(n).build();n.geometry.computeBoundingBox();let i=n.geometry.boundingBox??new ve(new b(-1,-1,-1),new b(1,1,1)),o=fr(r,at,i),s=new le;s.setAttribute(`position`,new R(o,3));let c=new ie({color:new H(Je),size:pt,transparent:!0,depthWrite:!1,alphaMap:new a().load(`./images/glow.png`)});mr(c,s,T);let l=new ke(s,c);l.rotation.set(-Math.PI/2,0,0),y.add(l),w=l,te(),ne();let u=new ve().setFromObject(w).getSize(new b);x.initReflector(u.x*8);let f=Math.max(u.x,u.y,u.z)*.5;S.init(f),C.init(f),M(y);let p=E;D=He.timeline({onComplete:()=>O=!0}),D.fromTo(w.scale,{x:.85,y:.85,z:.85},{x:1,y:1,z:1,duration:Tt,ease:`power3.out`},0).fromTo(d.position,{z:p*1.35,y:.25},{z:p,y:0,duration:Tt,ease:`power2.out`},0).fromTo(g,{darkness:1},{darkness:mt,duration:Tt,ease:`power2.out`},0)},void 0,e=>{console.error(`[globe] failed to load GLB`,e),N(e)}));let me=c,he=l,B=new ResizeObserver(e=>{for(let n of e){let e=Math.max(1,Math.floor(n.contentRect.width)),r=Math.max(1,Math.floor(n.contentRect.height));e===me&&r===he||(me=e,he=r,t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.setSize(e,r,!1),h.setSize(e,r),d.aspect=e/r,d.updateProjectionMatrix(),w&&ne())}});B.observe(e);let _e=new re,V=new b,ye=new b,be=new fe,xe=t=>{let n=e.getBoundingClientRect();if(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom){S.setPointer(null);return}p.x=(t.clientX-n.left)/n.width*2-1,p.y=-((t.clientY-n.top)/n.height)*2+1,f.setFromCamera(p,d),C.setParallax(p.x,p.y),S.setPointerScreen(p.x,p.y);let r=S.object?.position??y.position,i=S.raycastRadius||1.2;_e.center.copy(r),_e.radius=i;let a=null;f.ray.intersectSphere(_e,V)?a=V:(d.getWorldDirection(ye).negate(),be.setFromNormalAndCoplanarPoint(ye,r),f.ray.intersectPlane(be,V)&&(a=V)),a&&S.setPointer(a)},Se=()=>{S.setPointer(null)};return window.addEventListener(`pointermove`,xe),window.addEventListener(`pointerleave`,Se),{scene:u,camera:d,composer:h,bloom:_,vignette:g,water:x,particles:S,bgParticles:C,ready:F,get intro(){return D},getGlobeRoot:()=>w,dispose:()=>{D?.kill(),window.removeEventListener(`pointermove`,xe),window.removeEventListener(`pointerleave`,Se),window.removeEventListener(`scroll`,ce),document.removeEventListener(`visibilitychange`,pe),S.dispose(),C.dispose(),x.dispose(),B.disconnect(),t.setAnimationLoop(null),h.dispose(),t.dispose(),u.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(e=>e.dispose()):t&&t.dispose()})}}}export{hr as initGlobe};