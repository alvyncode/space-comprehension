import React, { useMemo, useEffect } from "react";
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  PerspectiveCamera,
  PivotControls,
  Edges,
} from "@react-three/drei";
import * as THREE from "three";

const Grid = ({ size, divisions }) => {
  const points = useMemo(() => {
    const coords = [];
    const step = size / divisions;
    for (let x = -size / 2; x <= size / 2; x += step) {
      for (let z = -size / 2; z <= size / 2; z += step) {
        coords.push(x, 0, z);
      }
    }
    return new THREE.Float32BufferAttribute(coords, 3);
  }, [size, divisions]);

  return (
    <>
      <gridHelper args={[size, divisions, "#444444", "#e5e5e5"]} />
      <axesHelper args={[-size / 2]} />
      <axesHelper args={[size / 2]} />
    </>
  );
};

const FigureRendue = ({ type, position, isSelected, onClickFigure }) => {
  
  // 1. Le nouveau matériau d'intersection
  const materielIntersection = (
    <meshStandardMaterial 
      transparent 
      opacity={0.1} 
      color="#000000" // Un beau bleu "néon"
      depthWrite={false}
      blending={THREE.AdditiveBlending} 
      side={THREE.DoubleSide} // Permet de voir l'intérieur des formes
    />
  );
  const materielInvisible = <meshBasicMaterial transparent opacity={0} depthWrite={false} />;

  let ContenuMesh = null;

  switch (type) {
    case 'Cube':
      ContenuMesh = (
        <mesh onClick={onClickFigure}>
          <boxGeometry args={[1, 1, 1]} />
          {materielIntersection}
          {/* On passe les bordures en blanc ou cyan clair pour aller avec l'effet "Scanner" */}
          <Edges scale={1} threshold={0.0001} color="#000000" />
        </mesh>
      );
      break;
    case 'Tétraèdre':
      ContenuMesh = (
        <mesh onClick={onClickFigure}
        rotation={[Math.atan(-1 / Math.sqrt(2)), 0, Math.PI / 4]}>
          <tetrahedronGeometry args={[1]} />
          {materielIntersection}
          <Edges scale={1} threshold={0.0001} color="#000000" />
          
        </mesh>
      );
      break;
      case "Plan":
      ContenuMesh = (
        <mesh rotation={[-Math.PI / 2, 0, 0]} onClick={onClickFigure}>
          <planeGeometry args={[2, 2]} />
          {materielIntersection}
          {/* Edges marche sur les plans, contrairement à Outlines */}
          <Edges scale={1} threshold={0.0001} color="#000000" />
        </mesh>
      );
      break;
    case 'Droite':  
      ContenuMesh = (
        <mesh onClick={onClickFigure}>
          <cylinderGeometry args={[0.01, 0.01, 30]} />
          
          {materielIntersection}
          <Edges scale={1} threshold={0.0001} color="#000000" />
        </mesh>
      );
      break;
    default:
      return null;
  }

  return (
    <group position={position}>
      <PivotControls 
        visible={isSelected}
        anchor={[0, 0, 0]}    
        depthTest={false}     
        lineWidth={2}         
        scale={1.5}           
      >
        {ContenuMesh}
      </PivotControls>
    </group>
  );
};

const GridBackground = ({ figures,supprimerFigure }) => {
  // 4. L'état qui retient l'ID de la figure actuellement cliquée
  const [figureSelectionnee, setFigureSelectionnee] = useState(null);

    useEffect(() => {
    const handleKeyDown = (event) => {
      // Si on appuie sur Suppr ou Retour arrière
      if (event.key === 'Delete' || event.key === 'Backspace') {
        // Et qu'une figure est bien sélectionnée
        if (figureSelectionnee !== null) {
          supprimerFigure(figureSelectionnee); // On la supprime du tableau
          setFigureSelectionnee(null); // On la désélectionne
        }
      }
    };

    // On attache l'écouteur à la fenêtre
    window.addEventListener('keydown', handleKeyDown);

    // Fonction de nettoyage (très important en React pour éviter les bugs)
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [figureSelectionnee, supprimerFigure]);
  
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        backgroundColor: "#ffffff",
      }}
    >
      {/* 5. onPointerMissed se déclenche quand on clique dans le vide (désélection) */}
      <Canvas
        shadows
        className="bg-[#00000026]"
        onPointerMissed={() => setFigureSelectionnee(null)}
      >
        <PerspectiveCamera makeDefault position={[12, 12, 12]} fov={45} />

        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} />

        <Grid size={20} divisions={20} />

        {figures &&
          figures.map((figure) => (
           <FigureRendue 
              key={figure.id} 
              type={figure.type} 
              position={figure.position} 
              isSelected={figureSelectionnee === figure.id}
              onClickFigure={(e) => {
              e.stopPropagation();
              setFigureSelectionnee(figure.id);
            }}
          />
          ))}

        <OrbitControls makeDefault enableZoom={true} rotateSpeed={0.5} />

        <ContactShadows opacity={0.3} scale={30} blur={2.5} far={5} />
      </Canvas>
    </div>
  );
};

export default GridBackground;
