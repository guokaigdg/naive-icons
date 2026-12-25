import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RouterIcon = defineComponent({
  name: 'RouterIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 10V25M36 10V25', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '6', y: '22', width: '34', height: '16', rx: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '13', cy: '30', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '20', cy: '30', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M28 30H34', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M18 14Q24 8 30 14M22 18Q24 16 26 18', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default RouterIcon;
