
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const GraphVisualizer = ({ items }) => {
    const svgRef = useRef();

    useEffect(() => {
        if (!items || items.length === 0) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();

        const width = 800;
        const height = 500;

        // Create random links for visualization if none provided
        const links = items.length > 1 ? items.slice(1).map((d, i) => ({
            source: items[Math.floor(Math.random() * i)].id,
            target: d.id
        })) : [];

        const simulation = d3.forceSimulation(items)
            .force("link", d3.forceLink(links).id(d => d.id).distance(100))
            .force("charge", d3.forceManyBody().strength(-300))
            .force("center", d3.forceCenter(width / 2, height / 2));

        const link = svg.append("g")
            .attr("stroke", "var(--ds-link)")
            .attr("stroke-opacity", 0.6)
            .selectAll("line")
            .data(links)
            .join("line")
            .attr("stroke-width", 2);

        const node = svg.append("g")
            .selectAll("g")
            .data(items)
            .join("g")
            .call(d3.drag()
                .on("start", dragstarted)
                .on("drag", dragged)
                .on("end", dragended));

        node.append("circle")
            .attr("r", 25)
            .attr("fill", "var(--ds-node-bg)")
            .attr("stroke", "var(--ds-node-border)")
            .attr("stroke-width", 2);

        node.append("text")
            .text(d => d.value)
            .attr("text-anchor", "middle")
            .attr("dy", ".35em")
            .attr("fill", "var(--text-main)")
            .attr("font-weight", "600");

        simulation.on("tick", () => {
            link
                .attr("x1", d => d.source.x)
                .attr("y1", d => d.source.y)
                .attr("x2", d => d.target.x)
                .attr("y2", d => d.target.y);

            node
                .attr("transform", d => `translate(${d.x},${d.y})`);
        });

        function dragstarted(event) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            event.subject.fx = event.subject.x;
            event.subject.fy = event.subject.y;
        }

        function dragged(event) {
            event.subject.fx = event.x;
            event.subject.fy = event.y;
        }

        function dragended(event) {
            if (!event.active) simulation.alphaTarget(0);
            event.subject.fx = null;
            event.subject.fy = null;
        }

        return () => simulation.stop();
    }, [items]);

    return (
        <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 800 500" style={{ overflow: 'visible' }} />
    );
};

export default GraphVisualizer;
