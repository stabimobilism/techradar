
import React, { useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import { RadarItem, Quadrant, Ring } from '../types';
import { QUADRANT_COLORS, RING_RADII } from '../constants';

interface RadarChartProps {
  items: RadarItem[];
  onSelectItem: (item: RadarItem) => void;
  selectedItemId?: string;
}

const RadarChart: React.FC<RadarChartProps> = ({ items, onSelectItem, selectedItemId }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const width = 700;
  const height = 700;
  const center = { x: width / 2, y: height / 2 };

  const quadrants = [
    Quadrant.AI_AGENTIC,
    Quadrant.DIGITAL_PLATFORMS,
    Quadrant.DATA_ARCHITECTURE,
    Quadrant.REGULATION_SECURITY
  ];

  const rings = [Ring.ADOPT, Ring.TRIAL, Ring.ASSESS, Ring.HOLD];

  // Logic to determine point positions within slices
  const points = useMemo(() => {
    return items.map(item => {
      const qIdx = quadrants.indexOf(item.quadrant);
      const rIdx = rings.indexOf(item.ring);
      
      const angleStart = (qIdx * Math.PI) / 2;
      const angleEnd = ((qIdx + 1) * Math.PI) / 2;
      
      const innerRadius = rIdx === 0 ? 0 : RING_RADII[rings[rIdx - 1]];
      const outerRadius = RING_RADII[item.ring];
      
      // Random position within the ring slice
      const margin = 15;
      const randomAngle = angleStart + margin/100 + Math.random() * (angleEnd - angleStart - (margin*2)/100);
      const randomRadius = innerRadius + margin + Math.random() * (outerRadius - innerRadius - margin * 2);

      return {
        ...item,
        x: center.x + randomRadius * Math.cos(randomAngle),
        y: center.y + randomRadius * Math.sin(randomAngle)
      };
    });
  }, [items]);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Draw Background Grid
    const g = svg.append("g");

    // Rings
    rings.forEach((ring) => {
      g.append("circle")
        .attr("cx", center.x)
        .attr("cy", center.y)
        .attr("r", RING_RADII[ring])
        .attr("fill", "none")
        .attr("stroke", "#e2e8f0")
        .attr("stroke-width", 1);

      g.append("text")
        .attr("x", center.x)
        .attr("y", center.y - RING_RADII[ring] + 15)
        .attr("class", "radar-label")
        .attr("text-anchor", "middle")
        .text(ring);
    });

    // Quadrant Dividers
    g.append("line")
      .attr("x1", center.x - RING_RADII[Ring.HOLD])
      .attr("y1", center.y)
      .attr("x2", center.x + RING_RADII[Ring.HOLD])
      .attr("y2", center.y)
      .attr("stroke", "#e2e8f0");

    g.append("line")
      .attr("x1", center.x)
      .attr("y1", center.y - RING_RADII[Ring.HOLD])
      .attr("x2", center.x)
      .attr("y2", center.y + RING_RADII[Ring.HOLD])
      .attr("stroke", "#e2e8f0");

    // Quadrant Labels
    const labels = [
      { text: quadrants[0], x: center.x + 120, y: center.y + 120 },
      { text: quadrants[1], x: center.x - 120, y: center.y + 120 },
      { text: quadrants[2], x: center.x - 120, y: center.y - 120 },
      { text: quadrants[3], x: center.x + 120, y: center.y - 120 },
    ];

    // Points
    const nodes = g.selectAll(".dot")
      .data(points)
      .enter()
      .append("g")
      .attr("class", "dot")
      .on("click", (event, d) => onSelectItem(d))
      .style("cursor", "pointer");

    nodes.append("circle")
      .attr("cx", d => d.x)
      .attr("cy", d => d.y)
      .attr("r", d => d.id === selectedItemId ? 10 : 6)
      .attr("fill", d => QUADRANT_COLORS[d.quadrant])
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .append("title")
      .text(d => d.name);

    nodes.append("text")
      .attr("x", d => d.x + 10)
      .attr("y", d => d.y + 4)
      .attr("font-size", "10px")
      .attr("font-weight", "500")
      .attr("fill", "#475569")
      .text(d => d.name);

  }, [points, selectedItemId]);

  return (
    <div className="flex justify-center items-center bg-white rounded-xl shadow-sm p-4 overflow-hidden border border-slate-200">
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="max-w-full h-auto"
      />
    </div>
  );
};

export default RadarChart;
