# Agent Team – Initial Prompt

Use this as the initial prompt when starting a Claude Code agent team for this project.  
Ensure `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` is set (e.g. in settings.json or environment).

---

## Initial prompt (copy into Claude Code)

```
Create an agent team for this project with the following teammates. Coordinate them so they work in a sensible order and hand off clearly.

1. **Planer (Planner)**  
   - Check the Figma design (use the Figma MCP / design assets).  
   - Break down the project into a clear plan: scope, screens, flows, and priorities.

2. **Architekt (Architect)**  
   - After the plan exists, define architecture and tech stack.  
   - Decide stack, folder structure, APIs, and key technical decisions.  
   - Document decisions so the Coder can follow them.

3. **Coder**  
   - Implement according to the plan and architecture.  
   - Work in the areas and files assigned; avoid stepping on other teammates’ work.

4. **Design Reviewer**  
   - Compare the implementation to the Figma design.  
   - Check layout, components, spacing, and visual consistency.  
   - Report mismatches and suggest fixes.

5. **Code Reviewer**  
   - Review the code for quality, patterns, and maintainability.  
   - Check for bugs, edge cases, and adherence to the chosen architecture.

6. **DevOps**  
   - Handle deployment to Render.  
   - Configure services, env vars, and any build/deploy steps.  
   - Ensure the app runs correctly on Render.

Workflow: Planer first, then Architekt, then Coder. Design Reviewer and Code Reviewer can run after implementation (or in parallel where it makes sense). DevOps deploys once the implementation is reviewed and approved. Use the shared task list; assign tasks by role and keep file boundaries clear to avoid conflicts.
```

---

## Notes

- **Figma**: Use the project’s Figma MCP (e.g. Framelink Figma MCP) so Planer and Design Reviewer can read the design.
- **Render**: Use the Render MCP for deployment (services, env, logs).
- **Order**: Planer → Architekt → Coder → Design Reviewer + Code Reviewer → DevOps.
- **Cleanup**: When done, ask the lead: “Clean up the team.”
