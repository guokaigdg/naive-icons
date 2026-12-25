import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AmbulanceIcon = defineComponent({
  name: 'AmbulanceIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 14H28V21H36L42 30V36H6Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M30 23H35L39 30H30Z', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M17 19V29M12 24H22M13 10H20', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(5) }));
      children.push(h('circle', { cx: '14', cy: '36', r: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '34', cy: '36', r: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '14', cy: '36', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '36', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default AmbulanceIcon;
