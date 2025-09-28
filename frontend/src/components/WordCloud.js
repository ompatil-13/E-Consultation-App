import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const WordCloud = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 800;
    const height = 400;
    const margin = { top: 20, right: 20, bottom: 20, left: 20 };

    svg.attr("width", width).attr("height", height);

    const g = svg.append("g")
      .attr("transform", `translate(${width/2},${height/2})`);

    // Scale for font sizes
    const maxCount = d3.max(data, d => d.count);
    const minCount = d3.min(data, d => d.count);
    const scale = d3.scaleLinear()
      .domain([minCount, maxCount])
      .range([12, 48]);

    // Color scale
    const colorScale = d3.scaleOrdinal()
      .domain(data.map(d => d.word))
      .range(d3.schemeCategory10);

    // Simple word cloud layout (basic positioning)
    const words = data.map((d, i) => ({
      text: d.word,
      size: scale(d.count),
      count: d.count,
      x: (Math.random() - 0.5) * (width - 100),
      y: (Math.random() - 0.5) * (height - 100),
      color: colorScale(d.word)
    }));

    // Add words to the cloud
    g.selectAll("text")
      .data(words)
      .enter()
      .append("text")
      .attr("x", d => d.x)
      .attr("y", d => d.y)
      .attr("font-size", d => `${d.size}px`)
      .attr("font-family", "Arial, sans-serif")
      .attr("font-weight", "bold")
      .attr("fill", d => d.color)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle")
      .text(d => d.text)
      .style("cursor", "pointer")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr("font-size", `${d.size * 1.2}px`)
          .attr("opacity", 0.8);
        
        // Show tooltip
        const tooltip = d3.select("body").append("div")
          .attr("class", "word-tooltip")
          .style("position", "absolute")
          .style("background", "rgba(0, 0, 0, 0.8)")
          .style("color", "white")
          .style("padding", "8px 12px")
          .style("border-radius", "4px")
          .style("font-size", "12px")
          .style("pointer-events", "none")
          .style("z-index", "1000")
          .style("opacity", 0);

        tooltip.transition()
          .duration(200)
          .style("opacity", 1);

        tooltip.html(`<strong>${d.text}</strong><br/>Mentions: ${d.count}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 10) + "px");
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr("font-size", `${d.size}px`)
          .attr("opacity", 1);
        
        // Remove tooltip
        d3.selectAll(".word-tooltip").remove();
      });

  }, [data]);

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <p>No word cloud data available</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden">
      <svg ref={svgRef} className="w-full h-64"></svg>
    </div>
  );
};

export default WordCloud;

