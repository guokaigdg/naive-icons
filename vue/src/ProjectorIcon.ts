import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ProjectorIcon = defineComponent({
  name: 'ProjectorIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '15', width: '34', height: '20', rx: '5', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M11 35V38M34 35V38', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '30', cy: '25', r: '11', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '30', cy: '25', r: '5', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M11 22H15M11 28H15', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default ProjectorIcon;
